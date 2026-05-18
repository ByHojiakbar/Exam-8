import {
  IsString,
  IsArray,
  IsOptional,
  IsNumber,
  ValidateNested,
  IsMongoId,
} from 'class-validator';
import { Type } from 'class-transformer';

export class ProductVariantDto {
  @IsString()
  @IsOptional()
  color?: string;

  @IsString()
  @IsOptional()
  colorHex?: string;

  @IsString()
  @IsOptional()
  storage?: string;

  @IsNumber()
  price: number;

  @IsNumber()
  @IsOptional()
  oldPrice?: number;

  @IsNumber()
  @IsOptional()
  stock?: number;
}

export class ProductSpecDto {
  @IsString()
  key: string;

  @IsString()
  value: string;
}

export class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsMongoId()
  category: string;

  @IsString()
  brand: string;

  @IsArray()
  @IsOptional()
  images?: string[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductVariantDto)
  variants: ProductVariantDto[];

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ProductSpecDto)
  specs?: ProductSpecDto[];

  @IsString()
  @IsOptional()
  batteryCapacity?: string;

  @IsString()
  @IsOptional()
  screenType?: string;

  @IsString()
  @IsOptional()
  screenDiagonal?: string;

  @IsString()
  @IsOptional()
  protectionClass?: string;

  @IsString()
  @IsOptional()
  builtInMemory?: string;
}
