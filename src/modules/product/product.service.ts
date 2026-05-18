import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

export interface ProductFilter {
  category?: string;
  brand?: string | string[];
  batteryCapacity?: string;
  screenType?: string;
  screenDiagonal?: string;
  protectionClass?: string;
  builtInMemory?: string;
  search?: string;
  sortBy?: 'rating' | 'price_asc' | 'price_desc' | 'newest';
  page?: number;
  limit?: number;
}

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  async create(dto: CreateProductDto) {
    return this.productModel.create(dto);
  }

  async findAll(filter: ProductFilter) {
    const query: any = { isActive: true };

    if (filter.category) query.category = filter.category;
    if (filter.brand) {
      query.brand = Array.isArray(filter.brand)
        ? { $in: filter.brand }
        : filter.brand;
    }
    if (filter.batteryCapacity) query.batteryCapacity = filter.batteryCapacity;
    if (filter.screenType) query.screenType = filter.screenType;
    if (filter.screenDiagonal) query.screenDiagonal = filter.screenDiagonal;
    if (filter.protectionClass) query.protectionClass = filter.protectionClass;
    if (filter.builtInMemory) query.builtInMemory = filter.builtInMemory;
    if (filter.search) query.$text = { $search: filter.search };

    let sort: any = { createdAt: -1 };
    if (filter.sortBy === 'rating') sort = { rating: -1 };
    if (filter.sortBy === 'price_asc') sort = { 'variants.0.price': 1 };
    if (filter.sortBy === 'price_desc') sort = { 'variants.0.price': -1 };

    const page = Number(filter.page) || 1;
    const limit = Number(filter.limit) || 12;
    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      this.productModel
        .find(query)
        .populate('category')
        .sort(sort)
        .skip(skip)
        .limit(limit),
      this.productModel.countDocuments(query),
    ]);

    return {
      products,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string) {
    const product = await this.productModel.findById(id).populate('category');
    if (!product) throw new NotFoundException('Mahsulot topilmadi');
    return product;
  }

  async update(id: string, dto: UpdateProductDto) {
    const product = await this.productModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!product) throw new NotFoundException('Mahsulot topilmadi');
    return product;
  }

  async remove(id: string) {
    await this.productModel.findByIdAndDelete(id);
    return { message: "Mahsulot o'chirildi" };
  }

  async getRelated(id: string) {
    const product = await this.findOne(id);
    return this.productModel
      .find({ category: product.category, _id: { $ne: id }, isActive: true })
      .limit(4);
  }

  async updateRating(productId: string, rating: number, reviewCount: number) {
    await this.productModel.findByIdAndUpdate(productId, {
      rating,
      reviewCount,
    });
  }
}
