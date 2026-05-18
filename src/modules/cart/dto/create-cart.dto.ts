import { IsMongoId, IsNumber, IsString, IsOptional, Min } from 'class-validator';

export class AddToCartDto {
  @IsMongoId()
  product: string;

  @IsString()
  name: string;

  @IsString()
  image: string;

  @IsNumber()
  price: number;

  @IsNumber()
  @Min(1)
  quantity: number;

  @IsString()
  @IsOptional()
  color?: string;

  @IsString()
  @IsOptional()
  storage?: string;
}
