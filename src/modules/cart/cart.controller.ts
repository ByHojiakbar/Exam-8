import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { AddToCartDto } from './dto/create-cart.dto';
import { UpdateCartItemDto, ApplyDiscountDto } from './dto/update-cart.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('cart')
@UseGuards(JwtAuthGuard)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(@Request() req) {
    return this.cartService.getCart(req.user._id);
  }

  @Post('items')
  addItem(@Request() req, @Body() dto: AddToCartDto) {
    return this.cartService.addItem(req.user._id, dto);
  }

  @Put('items')
  updateItem(@Request() req, @Body() dto: UpdateCartItemDto) {
    return this.cartService.updateItem(req.user._id, dto);
  }

  @Delete('items/:productId')
  removeItem(@Request() req, @Param('productId') productId: string) {
    return this.cartService.removeItem(req.user._id, productId);
  }

  @Post('discount')
  applyDiscount(@Request() req, @Body() dto: ApplyDiscountDto) {
    return this.cartService.applyDiscount(req.user._id, dto);
  }

  @Delete()
  clearCart(@Request() req) {
    return this.cartService.clearCart(req.user._id);
  }
}
