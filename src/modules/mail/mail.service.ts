import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailService {
  constructor(private mailerService: MailerService) {}

  async sendOtp(email: string, otp: string) {
    await this.mailerService.sendMail({
      to: email,
      subject: 'Cyber Shop — Tasdiqlash kodi',
      template: './otp',
      context: { otp },
    });
  }

  async sendOrderConfirmation(email: string, order: any) {
    await this.mailerService.sendMail({
      to: email,
      subject: `Cyber Shop — Buyurtma #${order._id} tasdiqlandi`,
      template: './order-confirmation',
      context: {
        orderId: order._id,
        items: order.items,
        total: order.total,
        shippingAddress: order.shippingAddress,
      },
    });
  }
}
