import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { JwtAuthGuard } from 'src/infra/guards/jwt.guard';
import { type AuthenticatedRequest } from 'src/auth/interfaces/authenticated-request.interface';

@Controller('users/me/favorites')
@UseGuards(JwtAuthGuard)
export class UserFavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Get()
  findMyFavorites(@Req() req: AuthenticatedRequest) {
    return this.favoritesService.findMyFavorites(req.user.sub);
  }
}
