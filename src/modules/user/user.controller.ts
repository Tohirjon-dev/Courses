import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Res,
  HttpException,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/register.dto';
import { AuthDto } from './dto/auth-user.dto';
import { Response } from 'express';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Post('register')
  async register(@Body() body: CreateUserDto) {
    return await this.userService.register(body);
  }
  @Post('login')
  async login(
    @Body() authDto: AuthDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const tokens = await this.userService.login(authDto);
    res.cookie('accessToken', tokens.accessToken, {
      httpOnly: true,
    });
    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
    });
    return tokens.message;
  }
}
