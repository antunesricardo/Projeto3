import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CategoryDocument = Category & Document;

@Schema({ timestamps: true })
export class Category {
  @Prop({ required: true })
  nome: string;

  @Prop()
  descricao: string;

  @Prop({ required: true, unique: true })
  slug: string;

  @Prop({ default: true })
  ativo: boolean;
}

export const CategorySchema = SchemaFactory.createForClass(Category);
