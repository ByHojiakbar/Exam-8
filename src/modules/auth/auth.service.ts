import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { User } from '../user/entities/user.entity';
import { OtpService } from '../cart/dto/services/otp.service';
import { MailService } from '../mail/mail.service';
import {
  RegisterDto,
  LoginDto,
  VerifyOtpDto,
  ForgotPasswordDto,
  ResetPasswordDto,
} from './dto/create-auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtService: JwtService,
    private otpService: OtpService,
    private mailService: MailService,
  ) {}

  async register(dto: RegisterDto) {
    const exists = await this.userModel.findOne({ email: dto.email });
    if (exists) throw new BadRequestException('Email allaqachon mavjud');

    const hashed = await bcrypt.hash(dto.password, 10);
    await this.userModel.create({ ...dto, password: hashed });

    const otp = this.otpService.generate(dto.email);
    await this.mailService.sendOtp(dto.email, otp);

    return { message: 'OTP emailga yuborildi' };
  }

  async verifyOtp(dto: VerifyOtpDto) {
    const valid = this.otpService.verify(dto.email, dto.otp);
    if (!valid)
      throw new BadRequestException("OTP noto'g'ri yoki muddati o'tgan");

    await this.userModel.findOneAndUpdate(
      { email: dto.email },
      { isVerified: true },
    );
    return { message: 'Email tasdiqlandi' };
  }

  async login(dto: LoginDto) {
    const user = await this.userModel.findOne({ email: dto.email });
    if (!user)
      throw new UnauthorizedException("Email yoki parol noto'g'ri");

    const match = await bcrypt.compare(dto.password, user.password);
    if (!match)
      throw new UnauthorizedException("Email yoki parol noto'g'ri");

    if (!user.isVerified)
      throw new BadRequestException('Email tasdiqlanmagan');

    const token = this.jwtService.sign({
      sub: user._id,
      email: user.email,
    });
    return { access_token: token };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.userModel.findOne({ email: dto.email });
    if (!user) throw new BadRequestException('Foydalanuvchi topilmadi');

    const otp = this.otpService.generate(dto.email);
    await this.mailService.sendOtp(dto.email, otp);
    return { message: 'OTP yuborildi' };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const valid = this.otpService.verify(dto.email, dto.otp);
    if (!valid)
      throw new BadRequestException("OTP noto'g'ri yoki muddati o'tgan");

    const hashed = await bcrypt.hash(dto.newPassword, 10);
    await this.userModel.findOneAndUpdate(
      { email: dto.email },
      { password: hashed },
    );
    return { message: 'Parol yangilandi' };
  }
}
