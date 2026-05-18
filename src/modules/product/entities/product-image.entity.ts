import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema()
export class ProductImage extends Document {
  @Prop({ type: Types.ObjectId, ref: 'Product', required: true })
  product: Types.ObjectId;

  @Prop({ required: true })
  url: string;

  @Prop({ default: false })
  isMain: boolean;
}

export const ProductImageSchema = SchemaFactory.createForClass(ProductImage);
