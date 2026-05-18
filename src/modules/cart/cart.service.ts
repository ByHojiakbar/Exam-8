import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Cart } from './entities/cart.entity';
import { AddToCartDto } from './dto/create-cart.dto';
import { UpdateCartItemDto, ApplyDiscountDto } from './dto/update-cart.dto';

const DISCOUNT_CODES: Record<string, number> = {
  CYBER10: 10,
  CYBER20: 20,
  SALE50: 50,
};

@Injectable()
export class CartService {
  constructor(@InjectModel(Cart.name) private cartModel: Model<Cart>) {}

  private calcSubtotal(items: any[]): number {
    return +items.reduce((sum, i) => sum + i.price * i.quantity, 0).toFixed(2);
  }

  async getCart(userId: string) {
    let cart = await this.cartModel
      .findOne({ user: userId })
      .populate('items.product');
    if (!cart) cart = await this.cartModel.create({ user: userId, items: [] });
    return cart;
  }

  async addItem(userId: string, dto: AddToCartDto) {
    let cart = await this.cartModel.findOne({ user: userId });
    if (!cart) cart = await this.cartModel.create({ user: userId, items: [] });

    const existingIndex = cart.items.findIndex(
      (i) =>
        i.product.toString() === dto.product &&
        i.color === dto.color &&
        i.storage === dto.storage,
    );

    if (existingIndex >= 0) {
      cart.items[existingIndex].quantity += dto.quantity;
    } else {
      cart.items.push(dto as any);
    }

    cart.subtotal = this.calcSubtotal(cart.items);
    await cart.save();
    return cart;
  }

  async updateItem(userId: string, dto: UpdateCartItemDto) {
    const cart = await this.cartModel.findOne({ user: userId });
    if (!cart) throw new NotFoundException('Savat topilmadi');

    const item = cart.items.find((i) => i.product.toString() === dto.product);
    if (!item) throw new NotFoundException('Mahsulot savatda topilmadi');

    item.quantity = dto.quantity;
    cart.subtotal = this.calcSubtotal(cart.items);
    await cart.save();
    return cart;
  }

  async removeItem(userId: string, productId: string) {
    const cart = await this.cartModel.findOne({ user: userId });
    if (!cart) throw new NotFoundException('Savat topilmadi');

    cart.items = cart.items.filter(
      (i) => i.product.toString() !== productId,
    ) as any;
    cart.subtotal = this.calcSubtotal(cart.items);
    await cart.save();
    return cart;
  }

  async applyDiscount(userId: string, dto: ApplyDiscountDto) {
    const cart = await this.cartModel.findOne({ user: userId });
    if (!cart) throw new NotFoundException('Savat topilmadi');

    const discount = DISCOUNT_CODES[dto.code.toUpperCase()];
    if (!discount) throw new BadRequestException("Noto'g'ri discount kodi");

    cart.discountCode = dto.code.toUpperCase();
    cart.discountAmount = +((cart.subtotal * discount) / 100).toFixed(2);
    await cart.save();
    return cart;
  }

  async clearCart(userId: string) {
  const cart = await this.cartModel.findOne({ user: userId });
  if (!cart) throw new NotFoundException('Savat topilmadi');
  cart.items = [] as any;
  cart.subtotal = 0;
  cart.discountCode = null;
  cart.discountAmount = 0;
  await cart.save();
  return { message: 'Savat tozalandi' };
}
}
