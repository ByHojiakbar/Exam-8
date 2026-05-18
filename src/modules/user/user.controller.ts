import {
  Controller,
  Get,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDto, AddAddressDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/enums/role.enum';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  getMe(@Request() req) {
    return this.userService.getMe(req.user._id);
  }

  @Put('me')
  updateMe(@Request() req, @Body() dto: UpdateUserDto) {
    return this.userService.updateMe(req.user._id, dto);
  }

  @Get('me/addresses')
  getAddresses(@Request() req) {
    return this.userService.getMe(req.user._id).then((u) => u.addresses);
  }

  @Put('me/addresses')
  addAddress(@Request() req, @Body() dto: AddAddressDto) {
    return this.userService.addAddress(req.user._id, dto);
  }

  @Put('me/addresses/:index')
  updateAddress(
    @Request() req,
    @Param('index') index: string,
    @Body() dto: AddAddressDto,
  ) {
    return this.userService.updateAddress(req.user._id, +index, dto);
  }

  @Delete('me/addresses/:index')
  deleteAddress(@Request() req, @Param('index') index: string) {
    return this.userService.deleteAddress(req.user._id, +index);
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  deleteUser(@Param('id') id: string) {
    return this.userService.deleteUser(id);
  }
}
