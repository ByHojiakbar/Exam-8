import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './entities/user.entity';
import { UpdateUserDto, AddAddressDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async getMe(userId: string) {
    const user = await this.userModel.findById(userId).select('-password');
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    return user;
  }

  async updateMe(userId: string, dto: UpdateUserDto) {
    const user = await this.userModel
      .findByIdAndUpdate(userId, dto, { new: true })
      .select('-password');
    return user;
  }

  async addAddress(userId: string, dto: AddAddressDto) {
    const user = await this.userModel.findById(userId);
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    user.addresses.push(dto);
    await user.save();
    return user.addresses;
  }

  async updateAddress(userId: string, index: number, dto: AddAddressDto) {
    const user = await this.userModel.findById(userId);
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    if (!user.addresses[index])
      throw new BadRequestException('Manzil topilmadi');
    user.addresses[index] = dto;
    await user.save();
    return user.addresses;
  }

  async deleteAddress(userId: string, index: number) {
    const user = await this.userModel.findById(userId);
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    if (!user.addresses[index])
      throw new BadRequestException('Manzil topilmadi');
    user.addresses.splice(index, 1);
    await user.save();
    return user.addresses;
  }

  async findAll() {
    return this.userModel.find().select('-password');
  }

  async findOne(id: string) {
    const user = await this.userModel.findById(id).select('-password');
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    return user;
  }

  async deleteUser(id: string) {
    await this.userModel.findByIdAndDelete(id);
    return { message: "Foydalanuvchi o'chirildi" };
  }
}
