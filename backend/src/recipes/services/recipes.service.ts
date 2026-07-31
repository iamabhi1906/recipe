/* eslint-disable @typescript-eslint/no-unsafe-assignment */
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

    return this.findById(savedRecipe.id);
  }

  async findAll(query: RecipeQueryDto) {
    const {
      page = 1,
      limit = 10,
      search,
      categoryIds,
      ingredientId,
      maxPrepTime,
      maxCookTime,
      servings,
      userId,
      sort,
    } = query;
    const qb = this.recipeRepository
      .createQueryBuilder('recipe')
      .leftJoinAndSelect('recipe.user', 'user')
      .leftJoinAndSelect('recipe.categories', 'category')
      .leftJoinAndSelect('recipe.ingredients', 'recipeIngredient')
      .leftJoinAndSelect('recipeIngredient.ingredient', 'ingredient')
      .leftJoinAndSelect('recipe.steps', 'step');
    qb.where('recipe.isPublic = :isPublic', { isPublic: true });
    if (search) {
      qb.andWhere(
        '(recipe.title ILIKE :search OR recipe.description ILIKE :search)',
        { search: `%${search}%` },
      );
    }

    if (categoryIds) {
      console.log(categoryIds);
      qb.andWhere('category.id IN (:...categoryIds)', { categoryIds });
    }

    if (ingredientId) {
      qb.andWhere('ingredient.id = :ingredientId', { ingredientId });
    }

    if (maxPrepTime !== undefined) {
      qb.andWhere('recipe.prepTime <= :maxPrepTime', { maxPrepTime });
    }

    if (maxCookTime !== undefined) {
      qb.andWhere('recipe.cookTime <= :maxCookTime', { maxCookTime });
    }

    if (servings !== undefined) {
      qb.andWhere('recipe.servings = :servings', { servings });
    }

    if (userId) {
      qb.andWhere('user.id = :userId', { userId });
    }

    switch (sort) {
      case 'popular':
        qb.orderBy('recipe.views', 'DESC');
        break;
      case 'oldest':
        qb.orderBy('recipe.createdAt', 'ASC');
        break;
      case 'latest':
      default:
        qb.orderBy('recipe.createdAt', 'DESC');
        break;
    }

    qb.skip((page - 1) * limit);
    qb.take(limit);

    const [recipes, total] = await qb.getManyAndCount();
    return {
      data: recipes,
      meta: { page, limit, total },
    };
  }

  async getLatest(limit = 10) {
    return this.recipeRepository.find({
      where: { isPublic: true },
      relations: {
        user: true,
        categories: true,
        ingredients: { ingredient: true },
        steps: true,
      },
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }

  async getPopular(limit = 10) {
    return this.recipeRepository.find({
      where: { isPublic: true },
      relations: {
        user: true,
        categories: true,
        ingredients: { ingredient: true },
        steps: true,
      },
      order: { views: 'DESC' },
      take: limit,
    });
  }

  async getTrending(limit = 10) {
    return this.recipeRepository.find({
      where: { isPublic: true },
      relations: {
        user: true,
        categories: true,
        ingredients: { ingredient: true },
        steps: true,
      },
      order: { views: 'DESC', createdAt: 'DESC' },
      take: limit,
    });
  }

  async getRelated(idOrSlug: string, limit = 5) {
    const targetRecipe = await this.findOne(idOrSlug, false);
    const categoryIds = targetRecipe.categories.map((c) => c.id);
    const ingredientIds = targetRecipe.ingredients
      .map((ri) => ri.ingredient?.id)
      .filter(Boolean);

    if (categoryIds.length === 0 && ingredientIds.length === 0) {
      return [];
    }

    const qb = this.recipeRepository
      .createQueryBuilder('recipe')
      .leftJoinAndSelect('recipe.user', 'user')
      .leftJoinAndSelect('recipe.categories', 'category')
      .leftJoinAndSelect('recipe.ingredients', 'recipeIngredient')
      .leftJoinAndSelect('recipeIngredient.ingredient', 'ingredient')
      .leftJoinAndSelect('recipe.steps', 'step')
      .where('recipe.id != :currentId', { currentId: targetRecipe.id })
      .andWhere('recipe.isPublic = :isPublic', { isPublic: true });

    const conditions: string[] = [];
    const params: Record<string, any> = {};

    if (categoryIds.length > 0) {
      conditions.push('category.id IN (:...categoryIds)');
      params.categoryIds = categoryIds;
    }

    if (ingredientIds.length > 0) {
      conditions.push('ingredient.id IN (:...ingredientIds)');
      params.ingredientIds = ingredientIds;
    }

    if (conditions.length > 0) {
      qb.andWhere(`(${conditions.join(' OR ')})`, params);
    }

    qb.orderBy('recipe.createdAt', 'DESC');
    qb.take(limit);

    return qb.getMany();
  }

  async findOne(slug: string, incrementView = false) {
    const recipe = await this.recipeRepository.findOne({
      where: { slug: slug },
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
    if (incrementView) {
      await this.recipeRepository.increment({ id: recipe.id }, 'views', 1);
      recipe.views += 1;
    }
    return recipe;
  }

  async findById(id: number, incrementView = false) {
    const recipe = await this.recipeRepository.findOne({
      where: { id },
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
    if (incrementView) {
      await this.recipeRepository.increment({ id: recipe.id }, 'views', 1);
      recipe.views += 1;
    }
    return recipe;
  }

  private generateUniqueSlug(title: string) {
    return slugify(title, {
      lower: true,
      strict: true,
      trim: true,
    });
  }
}
