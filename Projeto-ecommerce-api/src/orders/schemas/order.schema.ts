import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type OrderDocument = Order & Document;

class OrderItem {
  @Prop({ type: Types.ObjectId, ref: 'Product', required: true })
  produto: Types.ObjectId;

  @Prop({ required: true })
  quantidade: number;

  @Prop({ required: true })
  preco: number;
}

@Schema({ timestamps: true })
export class Order {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  usuario: Types.ObjectId;

  @Prop({ type: [OrderItem], required: true })
  itens: OrderItem[];

  @Prop({ required: true })
  total: number;

  @Prop({ required: true, enum: ['pendente', 'processando', 'enviado', 'entregue', 'cancelado'], default: 'pendente' })
  status: string;

  @Prop({ required: true })
  enderecoEntrega: string;

  @Prop()
  observacoes: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
