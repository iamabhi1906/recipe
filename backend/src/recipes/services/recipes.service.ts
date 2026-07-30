import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Recipe } from '../entities/recipe.entity';
import { In, Repository } from 'typeorm';
import { CreateRecipeDto } from '../dto/create-recipe.dto';
import RecipeQueryDto from '../dto/recipe-query.dto';
import { RecipesCategoryService } from './recipes-category.service';
import slugify from 'slugify';
import { Category } from 'src/categories/entities/category.entity';
import { IngredientsService } from 'src/ingredients/ingredients.service';
import { RecipesIngredientService } from './recipes-ingredient.service';
import { RecipesStepsService } from './recipes-steps.service';

@Injectable()
export class RecipesService {
  constructor(
    @InjectRepository(Recipe)
    private readonly recipeRepository: Repository<Recipe>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
    private readonly ingredientService: IngredientsService,
    private readonly recipeCategoryService: RecipesCategoryService,
    private readonly recipeIngredientService: RecipesIngredientService,
    private readonly recipeStepService: RecipesStepsService,
  ) {}

  async create(createRecipeDto: CreateRecipeDto, userId: string) {
    const slug = this.generateUniqueSlug(createRecipeDto.title);
    const recipe = this.recipeRepository.create({
      title: createRecipeDto.title,
      slug,
      description: createRecipeDto.description,
      images: createRecipeDto.images,
      prepTime: createRecipeDto.prepTime,
      cookTime: createRecipeDto.cookTime,
      servings: createRecipeDto.servings,
      user: {
        id: userId,
      },
    });
    const categories = await this.categoryRepository.find({
      where: { id: In(createRecipeDto.categoryIds) },
    });
    console.log(categories);
    if (categories.length !== createRecipeDto.categoryIds.length) {
      throw new NotFoundException('One or more categories not found.');
    }
    recipe.categories = categories;
    const savedRecipe = await this.recipeRepository.save(recipe);
    for (let i = 0; i < createRecipeDto.ingredients.length; i++) {
      const ingredient = createRecipeDto.ingredients[i];
      const ingredientSlug = slugify(ingredient.name, {
        lower: true,
        strict: true,
      });
      let foundIngredient =
        await this.ingredientService.findOneBySlug(ingredientSlug);
      if (!foundIngredient) {
        foundIngredient = await this.ingredientService.create({
          name: ingredient.name,
        });
      }
      await this.recipeIngredientService.create(
        savedRecipe,
        foundIngredient,
        ingredient,
        i + 1,
      );
    }
    for (const step of createRecipeDto.steps) {
      await this.recipeStepService.create(savedRecipe, step);
    }

    return this.findOne(savedRecipe.id);
  }

  async findAll(query: RecipeQueryDto) {
    const { page = 1, limit = 10, search, categoryId, userId, sort } = query;
    const qb = this.recipeRepository
      .createQueryBuilder('recipe')
      .leftJoinAndSelect('recipe.user', 'user')
      .leftJoinAndSelect('recipe.categories', 'category')
      .leftJoinAndSelect('recipe.ingredients', 'ingredient');
    if (search) {
      qb.andWhere(
        '(recipe.title ILIKE :search OR recipe.description ILIKE :search)',
        { search: `%${search}%` },
      );
    }
    if (categoryId) qb.andWhere('category.id = :categoryId', { categoryId });
    if (userId) qb.andWhere('user.id = :userId', { userId });
    switch (sort) {
      case 'popular':
        qb.orderBy('recipe.views', 'DESC');
        break;
      case 'oldest':
        qb.orderBy('recipe.createdAt', 'ASC');
        break;
      default:
        qb.orderBy('recipe.createdAt', 'DESC');
    }
    qb.skip((page - 1) * limit);
    qb.take(limit);
    const [recipes, total] = await qb.getManyAndCount();
    return {
      data: recipes,
      meta: { page, limit, total },
    };
  }

  async findOne(idOrSlug: string) {
    const recipe = await this.recipeRepository.findOne({
      where: [{ id: idOrSlug }, { slug: idOrSlug }],
      relations: {
        user: true,
        categories: true,
        ingredients: { ingredient: true },
        steps: true,
      },
    });
    if (!recipe) {
      throw new NotFoundException('Recipe not found.');
    }
    return recipe;
  }

  //   async update(id: string, user: User, updateRecipeDto: UpdateRecipeDto) {}

  //   async remove(id: string, user: User) {}

  private generateUniqueSlug(title: string) {
    return slugify(title, {
      lower: true,
      strict: true,
      trim: true,
    });
  }

  //   private async findRecipeOrThrow(id: string) {}

  //   private async checkOwnership(recipe: Recipe, userId: string) {}
}
