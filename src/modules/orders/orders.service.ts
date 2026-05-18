import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, ShipmentMethod, OrderStatus } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { MailService } from '../mail/mail.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<Order>,
    private mailService: MailService,
  ) {}

  private calcShippingCost(method: ShipmentMethod): number {
    if (method === ShipmentMethod.EXPRESS) return 8.5;
    return 0;
  }

  async create(userId: string, dto: CreateOrderDto, userEmail: string) {
    const subtotal = dto.items.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0,
    );
    const shippingCost = this.calcShippingCost(dto.shipmentMethod);
    const tax = +(subtotal * 0.02).toFixed(2);
    const total = +(subtotal + shippingCost + tax).toFixed(2);

    const orderData = {
      user: userId,
      items: dto.items.map((i) => ({
        product: i.product as any,
        name: i.name,
        image: i.image,
        price: i.price,
        quantity: i.quantity,
        color: i.color,
        storage: i.storage,
      })),
      shippingAddress: dto.shippingAddress,
      shipmentMethod: dto.shipmentMethod,
      paymentMethod: dto.paymentMethod,
      discountCode: dto.discountCode,
      scheduledDate: dto.scheduledDate,
      subtotal,
      shippingCost,
      tax,
      total,
    };

    const order = await this.orderModel.create(orderData);
    await this.mailService.sendOrderConfirmation(userEmail, order);
    return order;
  }

  async findMyOrders(userId: string) {
    return this.orderModel
      .find({ user: userId })
      .sort({ createdAt: -1 });
  }

  async findOne(id: string, userId: string) {
    const order = await this.orderModel.findOne({ _id: id, user: userId });
    if (!order) throw new NotFoundException('Buyurtma topilmadi');
    return order;
  }

  async cancelOrder(id: string, userId: string) {
    const order = await this.orderModel.findOne({ _id: id, user: userId });
    if (!order) throw new NotFoundException('Buyurtma topilmadi');
    if (order.status !== OrderStatus.PENDING)
      throw new BadRequestException(
        'Faqat kutilayotgan buyurtmani bekor qilish mumkin',
      );
    order.status = OrderStatus.CANCELLED;
    await order.save();
    return order;
  }

  async findAll() {
    return this.orderModel
      .find()
      .populate('user', 'firstName lastName email')
      .sort({ createdAt: -1 });
  }

  async updateStatus(id: string, dto: UpdateOrderDto) {
    const order = await this.orderModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!order) throw new NotFoundException('Buyurtma topilmadi');
    return order;
  }
}