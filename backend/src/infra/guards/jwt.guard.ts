import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

import { TokenService } from '../../token/token.service';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly tokenService: TokenService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractToken(request);
    if (!token) {
      throw new UnauthorizedException('Authentication required');
    }
    const payload = await this.tokenService.verifyAccessToken(token);
    request['user'] = payload;
    return true;
  }

  private extractToken(request: Request): string | null {
    const isMobileRequest =
      request.headers['x-requested-with'] === 'mobile-app';
    if (isMobileRequest) {
      const authHeader = request.headers.authorization;
      if (!authHeader?.startsWith('Bearer ')) {
        throw new UnauthorizedException(
          'Authorization header with Bearer token is missing',
        );
      }
      return authHeader.substring(7);
    }
    return (request.cookies?.access_token as string) ?? null;
  }
}
