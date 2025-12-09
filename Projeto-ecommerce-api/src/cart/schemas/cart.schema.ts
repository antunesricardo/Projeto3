import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CartDocument = Cart & Document;

class CartItem {
  @Prop({ type: Types.ObjectId, ref: 'Product', required: true })
  produto: Types.ObjectId;

  @Prop({ required: true })
  quantidade: number;

  @Prop({ required: true })
  preco: number;
}

@Schema({ timestamps: true })
export class Cart {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  usuario: Types.ObjectId;

  @Prop({ type: [CartItem], default: [] })
  itens: CartItem[];

  @Prop({ default: 0 })
  total: number;
}

export const CartSchema = SchemaFactory.createForClass(Cart);
