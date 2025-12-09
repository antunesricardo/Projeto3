import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './schemas/order.schema';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { CartService } from '../cart/cart.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    private cartService: CartService,
  ) {}

  async create(userId: string, createOrderDto: CreateOrderDto): Promise<Order> {
    const cart = await this.cartService.getCart(userId);

    if (!cart.itens || cart.itens.length === 0) {
      throw new BadRequestException('Carrinho vazio');
    }

    const order = new this.orderModel({
      usuario: userId,
      itens: cart.itens,
      total: cart.total,
      status: 'pendente',
      enderecoEntrega: createOrderDto.enderecoEntrega,
      observacoes: createOrderDto.observacoes,
    });

    await order.save();
    await this.cartService.clearCart(userId);

    return this.findOne(order._id.toString());
  }

  async findAll(): Promise<Order[]> {
    return this.orderModel
      .find()
      .populate('usuario')
      .populate('itens.produto')
      .sort({ createdAt: -1 })
      .exec();
  }

  async findByUser(userId: string): Promise<Order[]> {
    return this.orderModel
      .find({ usuario: userId })
      .populate('itens.produto')
      .sort({ createdAt: -1 })
      .exec();
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.orderModel
      .findById(id)
      .populate('usuario')
      .populate('itens.produto')
      .exec();

    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }

    return order;
  }

  async updateStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto): Promise<Order> {
    const order = await this.orderModel.findByIdAndUpdate(
      id,
      { status: updateOrderStatusDto.status },
      { new: true },
    ).populate('usuario').populate('itens.produto').exec();

    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }

    return order;
  }

  async remove(id: string): Promise<void> {
    const result = await this.orderModel.findByIdAndDelete(id).exec();

    if (!result) {
      throw new NotFoundException('Pedido não encontrado');
    }
  }
}
