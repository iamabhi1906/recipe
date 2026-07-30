import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Favorite } from './entities/favorite.entity';
import { FavoritesService } from './favorites.service';
import { FavoritesController } from './favorites.controller';
import { UserFavoritesController } from './user-favorites.controller';
import { RecipesModule } from 'src/recipes/recipes.module';
import { UsersModule } from 'src/users/users.module';
import { TokenModule } from 'src/token/token.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Favorite]),
    RecipesModule,
    UsersModule,
    TokenModule,
  ],
  providers: [FavoritesService],
  controllers: [FavoritesController, UserFavoritesController],
  exports: [FavoritesService],
})
export class FavoritesModule {}
