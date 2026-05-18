import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  SHIPPING = 'shipping',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
}

export enum ShipmentMethod {
  FREE = 'free',
  EXPRESS = 'express',
  SCHEDULE = 'schedule',
}

export enum PaymentMethod {
  CREDIT_CARD = 'credit_card',
  PAYPAL = 'paypal',
  PAYPAL_CREDIT = 'paypal_credit',
}

@Schema({ timestamps: true })
export class Order extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user: Types.ObjectId;

  @Prop({ type: [Object], required: true })
  items: {
    product: Types.ObjectId;
    name: string;
    image: string;
    price: number;
    quantity: number;
    color?: string;
    storage?: string;
  }[];

  @Prop({ type: Object, required: true })
  shippingAddress: {
    label: string;
    fullAddress: string;
    phone: string;
  };

  @Prop({ enum: ShipmentMethod, default: ShipmentMethod.FREE })
  shipmentMethod: ShipmentMethod;

  @Prop({ default: 0 })
  shippingCost: number;

  @Prop({ required: true })
  subtotal: number;

  @Prop({ default: 0 })
  tax: number;

  @Prop({ required: true })
  total: number;

  @Prop({ enum: PaymentMethod, default: PaymentMethod.CREDIT_CARD })
  paymentMethod: PaymentMethod;

  @Prop({ enum: OrderStatus, default: OrderStatus.PENDING })
  status: OrderStatus;

  @Prop()
  discountCode: string;

  @Prop({ default: 0 })
  discountAmount: number;

  @Prop()
  scheduledDate: Date;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
