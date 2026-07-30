import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Favorite } from './entities/favorite.entity';
import { Repository } from 'typeorm';
import { RecipesService } from 'src/recipes/services/recipes.service';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class FavoritesService {
  constructor(
    @InjectRepository(Favorite)
    private readonly favoriteRepository: Repository<Favorite>,
    private readonly recipesService: RecipesService,
    private readonly usersService: UsersService,
  ) {}

  async add(recipeId: string, userId: string): Promise<Favorite> {
    const recipe = await this.recipesService.findOne(recipeId);
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found.');
    }

    const existing = await this.favoriteRepository.findOne({
      where: {
        user: { id: userId },
        recipe: { id: recipe.id },
      },
    });

    if (existing) {
      throw new ConflictException('Recipe is already in favorites.');
    }

    const favorite = this.favoriteRepository.create({
      user,
      recipe,
    });

    return this.favoriteRepository.save(favorite);
  }

  async remove(
    recipeId: string,
    userId: string,
  ): Promise<{ message: string }> {
    const recipe = await this.recipesService.findOne(recipeId);
    const favorite = await this.favoriteRepository.findOne({
      where: {
        user: { id: userId },
        recipe: { id: recipe.id },
      },
    });

    if (!favorite) {
      throw new NotFoundException('Favorite not found.');
    }

    await this.favoriteRepository.remove(favorite);
    return { message: 'Recipe removed from favorites.' };
  }

  async findMyFavorites(userId: string): Promise<Favorite[]> {
    return this.favoriteRepository.find({
      where: { user: { id: userId } },
      relations: {
        recipe: {
          categories: true,
          ingredients: { ingredient: true },
          user: true,
        },
      },
      order: { createdAt: 'DESC' },
    });
  }

  async isFavorite(
    recipeId: string,
    userId: string,
  ): Promise<{ isFavorite: boolean }> {
    const recipe = await this.recipesService.findOne(recipeId);
    const count = await this.favoriteRepository.count({
      where: {
        user: { id: userId },
        recipe: { id: recipe.id },
      },
    });

    return { isFavorite: count > 0 };
  }
}
