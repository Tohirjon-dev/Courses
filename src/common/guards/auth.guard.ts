import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Response } from 'express';
import { TokenService } from 'src/modules/Token/token.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private tokenService: TokenService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const ctx = context.switchToHttp().getRequest();
    const res: Response = context.switchToHttp().getResponse();

    const accessToken = ctx.cookies?.accessToken;
    const refreshToken = ctx.cookies?.refreshToken;

    try {
      const decoded = await this.tokenService.verifyAccessToken(accessToken);
      ctx.user = decoded;
      return true;
    } catch (err) {}

    if (!refreshToken)
      throw new UnauthorizedException("Bu jarayon uchun logindan o'ting");

    try {
      const decoded = await this.tokenService.verifyRefreshToken(refreshToken);

      const newAccessToken = await this.tokenService.generateAccessToken({
        id: decoded.id,
        role: decoded.role,
      });

      res.cookie('authToken', newAccessToken, {
        httpOnly: true,
        secure: false,
      });

      ctx.user = decoded;
      return true;
    } catch (err) {
      throw new UnauthorizedException('Tokenlar eskirgan. Qayta login qiling');
    }
  }
}
