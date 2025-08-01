import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  OnApplicationBootstrap,
} from '@nestjs/common';
import { PrismaService } from 'src/db/database.service';
import { ConfigService } from '@nestjs/config';
import { CreateUserDto } from './dto/register.dto';
import { passwordHash, verifyPassword } from 'src/common/utils/password.hash';
import { AuthDto } from './dto/auth-user.dto';
import { TokenService } from '../Token/token.service';

@Injectable()
export class UserService implements OnApplicationBootstrap {
  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
    private tokenService: TokenService,
  ) {}
  async onApplicationBootstrap() {
    const adminEmail = this.config.get<string>('ADMIN_EMAIL');
    const adminPassword = this.config.get('ADMIN_PASSWORD');
    const existing = await this.prisma.user.findUnique({
      where: { email: adminEmail },
    });
    if (!existing) {
      const hashedPassword = await passwordHash(adminPassword);
      await this.prisma.user.create({
        data: {
          name: this.config.get<string>('ADMIN_NAME')!,
          email: adminEmail!,
          password: hashedPassword,
          role: 'ADMIN',
        },
      });
    }
  }
  async register(dto: CreateUserDto) {
    const findUSer = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (findUSer)
      throw new ConflictException(
        "Siz allaqachon registrasiya jarayonidan o'tgansiz",
      );
    const hashedPassword = await passwordHash(dto.password);
    const newUser = await this.prisma.user.create({
      data: { ...dto, password: hashedPassword },
    });
    return { message: "Muvafaqiyatli ro'yxatdan o'tdingiz", newUser };
  }
  async login(dto: AuthDto) {
    const findUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (!findUser) throw new NotFoundException('Email topilmadi');
    const isMatch = await verifyPassword(dto.password, findUser.password);
    if (!isMatch) throw new ForbiddenException('Parol xato');
    const accessToken = await this.tokenService.generateAccessToken({
      id: findUser.id,
      role: findUser.role,
    });
    const refreshToken = await this.tokenService.generateRefreshToken({
      id: findUser.id,
      role: findUser.role,
    });
    return { message: 'Tizimga xush kelibsiz', accessToken, refreshToken };
  }
}
