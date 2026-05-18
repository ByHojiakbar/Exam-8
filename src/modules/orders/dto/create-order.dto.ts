import {
  IsEnum,
  IsString,
  IsOptional,
  IsArray,
  ValidateNested,
  IsNumber,
  IsMongoId,
  IsDateString,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ShipmentMethod, PaymentMethod } from '../entities/order.entity';

export class OrderItemDto {
  @IsMongoId()
  product: string;

  @IsString()
  name: string;

  @IsString()
  image: string;

  @IsNumber()
  price: number;

  @IsNumber()
  quantity: number;

  @IsString()
  @IsOptional()
  color?: string;

  @IsString()
  @IsOptional()
  storage?: string;
}

export class ShippingAddressDto {
  @IsString()
  label: string;

  @IsString()
  fullAddress: string;

  @IsString()
  phone: string;
}

export class CreateOrderDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];

  @ValidateNested()
  @Type(() => ShippingAddressDto)
  shippingAddress: ShippingAddressDto;

  @IsEnum(ShipmentMethod)
  shipmentMethod: ShipmentMethod;

  @IsEnum(PaymentMethod)
  paymentMethod: PaymentMethod;

  @IsString()
  @IsOptional()
  discountCode?: string;

  @IsDateString()
  @IsOptional()
  scheduledDate?: Date;
}
