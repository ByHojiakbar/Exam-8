import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Review } from './entities/review.entity';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { ProductService } from '../product/product.service';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectModel(Review.name) private reviewModel: Model<Review>,
    private productService: ProductService,
  ) {}

  private async recalcRating(productId: string) {
    const reviews = await this.reviewModel.find({ product: productId });
    const count = reviews.length;
    const avg = count
      ? +(reviews.reduce((s, r) => s + r.rating, 0) / count).toFixed(1)
      : 0;
    await this.productService.updateRating(productId, avg, count);
  }

  async create(userId: string, dto: CreateReviewDto) {
    const exists = await this.reviewModel.findOne({
      user: userId,
      product: dto.product,
    });
    if (exists)
      throw new BadRequestException('Siz allaqachon sharh qoldirgansiz');

    const review = await this.reviewModel.create({ user: userId, ...dto });
    await this.recalcRating(dto.product);
    return review;
  }

  async findByProduct(productId: string) {
    return this.reviewModel
      .find({ product: productId })
      .populate('user', 'firstName lastName avatar')
      .sort({ createdAt: -1 });
  }

  async update(id: string, userId: string, dto: UpdateReviewDto) {
    const review = await this.reviewModel.findOne({ _id: id, user: userId });
    if (!review) throw new NotFoundException('Sharh topilmadi');
    Object.assign(review, dto);
    await review.save();
    await this.recalcRating(review.product.toString());
    return review;
  }

  async remove(id: string, userId: string) {
    const review = await this.reviewModel.findOne({ _id: id, user: userId });
    if (!review) throw new NotFoundException('Sharh topilmadi');
    const productId = review.product.toString();
    await review.deleteOne();
    await this.recalcRating(productId);
    return { message: "Sharh o'chirildi" };
  }
}
