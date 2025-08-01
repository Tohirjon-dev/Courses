import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { userPayload } from 'src/common/interfaces/user-payload.interface';

@Injectable()
export class TokenService {
  constructor(
    private jwt: JwtService,
    private config: ConfigService,
  ) {}
  async generateAccessToken(payload: userPayload): Promise<string> {
    return await this.jwt.signAsync(payload, {
      secret: this.config.get<string>('jwt.accessSecret'),
      expiresIn: this.config.get<string>('jwt.accessExpires'),
    });
  }
  async generateRefreshToken(payload: userPayload): Promise<string> {
    return await this.jwt.signAsync(payload, {
      secret: this.config.get<string>('jwt.refreshSecret'),
      expiresIn: this.config.get<string>('jwt.refreshExpires'),
    });
  }
  async verifyAccessToken(token: string): Promise<any> {
    return await this.jwt.verifyAsync(token, {
      secret: this.config.get<string>('jwt.accessSecret'),
    });
  }
  async verifyRefreshToken(token: string): Promise<any> {
    return await this.jwt.verifyAsync(token, {
      secret: this.config.get<string>('jwt.refreshSecret'),
    });
  }
}
