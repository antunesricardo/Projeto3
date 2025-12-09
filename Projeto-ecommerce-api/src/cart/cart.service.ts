import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Cart, CartDocument } from './schemas/cart.schema';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { ProductsService } from '../products/products.service';

@Injectable()
export class CartService {
  constructor(
    @InjectModel(Cart.name) private cartModel: Model<CartDocument>,
    private productsService: ProductsService,
  ) {}

  async getCart(userId: string): Promise<Cart> {
    let cart = await this.cartModel
      .findOne({ usuario: userId })
      .populate('itens.produto')
      .exec();

    if (!cart) {
      cart = await this.cartModel.create({ usuario: userId, itens: [], total: 0 });
    }

    return cart;
  }

  async addToCart(userId: string, addToCartDto: AddToCartDto): Promise<Cart> {
    const product = await this.productsService.findOne(addToCartDto.produtoId);

    if (product.estoque < addToCartDto.quantidade) {
      throw new BadRequestException('Estoque insuficiente');
    }

    let cart = await this.cartModel.findOne({ usuario: userId });

    if (!cart) {
      cart = new this.cartModel({ usuario: userId, itens: [], total: 0 });
    }

    const existingItemIndex = cart.itens.findIndex(
      (item) => item.produto.toString() === addToCartDto.produtoId,
    );

    if (existingItemIndex > -1) {
      cart.itens[existingItemIndex].quantidade += addToCartDto.quantidade;
    } else {
      cart.itens.push({
        produto: product._id as any,
        quantidade: addToCartDto.quantidade,
        preco: product.preco,
      });
    }

    cart.total = cart.itens.reduce((sum, item) => sum + item.preco * item.quantidade, 0);

    await cart.save();
    return this.getCart(userId);
  }

  async removeFromCart(userId: string, productId: string): Promise<Cart> {
    const cart = await this.cartModel.findOne({ usuario: userId });

    if (!cart) {
      throw new NotFoundException('Carrinho não encontrado');
    }

    cart.itens = cart.itens.filter((item) => item.produto.toString() !== productId);
    cart.total = cart.itens.reduce((sum, item) => sum + item.preco * item.quantidade, 0);

    await cart.save();
    return this.getCart(userId);
  }

  async clearCart(userId: string): Promise<Cart> {
    const cart = await this.cartModel.findOne({ usuario: userId });

    if (!cart) {
      throw new NotFoundException('Carrinho não encontrado');
    }

    cart.itens = [];
    cart.total = 0;

    await cart.save();
    return cart;
  }

  async updateQuantity(userId: string, productId: string, quantidade: number): Promise<Cart> {
    const cart = await this.cartModel.findOne({ usuario: userId });

    if (!cart) {
      throw new NotFoundException('Carrinho não encontrado');
    }

    const itemIndex = cart.itens.findIndex((item) => item.produto.toString() === productId);

    if (itemIndex === -1) {
      throw new NotFoundException('Produto não encontrado no carrinho');
    }

    if (quantidade <= 0) {
      return this.removeFromCart(userId, productId);
    }

    cart.itens[itemIndex].quantidade = quantidade;
    cart.total = cart.itens.reduce((sum, item) => sum + item.preco * item.quantidade, 0);

    await cart.save();
    return this.getCart(userId);
  }
}
