import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true })
  nome: string;

  @Prop({ required: true })
  descricao: string;

  @Prop({ required: true })
  preco: number;

  @Prop({ required: true, default: 0 })
  estoque: number;

  @Prop({ type: [String], default: [] })
  imagens: string[];

  @Prop({ type: Types.ObjectId, ref: 'Category', required: true })
  categoria: Types.ObjectId;

  @Prop({ default: true })
  ativo: boolean;

  @Prop()
  slug: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
