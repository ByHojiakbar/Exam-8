import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Product extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ type: Types.ObjectId, ref: 'Category', required: true })
  category: Types.ObjectId;

  @Prop({ required: true })
  brand: string;

  @Prop({ type: [String], default: [] })
  images: string[];

  @Prop({
    type: [Object],
    default: [],
  })
  variants: {
    color?: string;
    colorHex?: string;
    storage?: string;
    price: number;
    oldPrice?: number;
    stock: number;
  }[];

  @Prop({ type: [Object], default: [] })
  specs: {
    key: string;
    value: string;
  }[];

  @Prop({ default: 0 })
  rating: number;

  @Prop({ default: 0 })
  reviewCount: number;

  @Prop({ default: true })
  isActive: boolean;

  @Prop()
  batteryCapacity: string;

  @Prop()
  screenType: string;

  @Prop()
  screenDiagonal: string;

  @Prop()
  protectionClass: string;

  @Prop()
  builtInMemory: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);

ProductSchema.index({ name: 'text', brand: 'text', description: 'text' });
