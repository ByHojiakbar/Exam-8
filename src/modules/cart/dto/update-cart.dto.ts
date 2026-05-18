import { IsMongoId, IsNumber, IsString, Min } from 'class-validator';

export class UpdateCartItemDto {
  @IsMongoId()
  product: string;

  @IsNumber()
  @Min(1)
  quantity: number;
}

export class ApplyDiscountDto {
  @IsString()
  code: string;
}
