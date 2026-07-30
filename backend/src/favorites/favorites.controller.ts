import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { JwtAuthGuard } from 'src/infra/guards/jwt.guard';
import { type AuthenticatedRequest } from 'src/auth/interfaces/authenticated-request.interface';

@Controller('recipes')
@UseGuards(JwtAuthGuard)
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Post(':id/favorite')
  add(@Param('id') recipeId: string, @Req() req: AuthenticatedRequest) {
    return this.favoritesService.add(recipeId, req.user.sub);
  }

  @Delete(':id/favorite')
  remove(@Param('id') recipeId: string, @Req() req: AuthenticatedRequest) {
    return this.favoritesService.remove(recipeId, req.user.sub);
  }

  @Get(':id/is-favorite')
  isFavorite(@Param('id') recipeId: string, @Req() req: AuthenticatedRequest) {
    return this.favoritesService.isFavorite(recipeId, req.user.sub);
  }
}
