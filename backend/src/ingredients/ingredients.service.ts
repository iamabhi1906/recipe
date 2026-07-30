import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Ingredient } from './entities/ingredient.entity';
import { CreateIngredientDto } from './dto/create-ingredient.dto';
import { UpdateIngredientDto } from './dto/update-ingredient.dto';
import IngredientQueryDto from './dto/ingredient-query.dto';
import slugify from 'slugify';

@Injectable()
export class IngredientsService {
  constructor(
    @InjectRepository(Ingredient)
    private readonly ingredientRepository: Repository<Ingredient>,
  ) { }

  async create(createIngredientDto: CreateIngredientDto) {
    const slug = slugify(createIngredientDto.name, {
      lower: true,
      strict: true,
      trim: true,
    });
    const exists = await this.ingredientRepository.findOne({ where: { slug } });
    if (exists) {
      throw new ConflictException('Ingredient already exists.');
    }
    const ingredient = this.ingredientRepository.create({
      ...createIngredientDto,
      slug,
    });
    return this.ingredientRepository.save(ingredient);
  }

  async findAll(query: IngredientQueryDto) {
    const { page = 1, limit = 10, search } = query;
    const queryBuilder = this.ingredientRepository
      .createQueryBuilder('ingredient')
      .orderBy('ingredient.name', 'ASC')
      .skip((page - 1) * limit)
      .take(limit);
    if (search) {
      queryBuilder.andWhere(
        '(ingredient.name ILIKE :search OR ingredient.description ILIKE :search)',
        {
          search: `%${search}%`,
        },
      );
    }
    const [ingredients, total] = await queryBuilder.getManyAndCount();
    return {
      data: ingredients,
      meta: { page, limit, total },
    };
  }

  async findOneBySlug(slug: string) {
    const ingredient = await this.ingredientRepository.findOne({
      where: { slug },
    });
    return ingredient;
  }

  async findOneById(id: number) {
    const ingredient = await this.ingredientRepository.findOne({
      where: { id },
    });
    if (!ingredient) {
      throw new NotFoundException('Ingredient not found.');
    }
    return ingredient;
  }

  async update(id: number, updateIngredientDto: UpdateIngredientDto) {
    const ingredient = await this.findOneById(id);
    if (updateIngredientDto.name) {
      ingredient.name = updateIngredientDto.name;
      ingredient.slug = slugify(updateIngredientDto.name, {
        lower: true,
        strict: true,
        trim: true,
      });
    }
    if (updateIngredientDto.image !== undefined) {
      ingredient.image = updateIngredientDto.image;
    }
    if (updateIngredientDto.description !== undefined) {
      ingredient.description = updateIngredientDto.description;
    }
    return this.ingredientRepository.save(ingredient);
  }

  async remove(id: number) {
    const ingredient = await this.findOneById(id);
    await this.ingredientRepository.remove(ingredient);
    return {
      message: 'Ingredient deleted successfully.',
    };
  }

  async findOrCreate(name: string, image?: string) {
    const slug = slugify(name, {
      lower: true,
      strict: true,
      trim: true,
    });
    const existing = await this.ingredientRepository.findOne({
      where: { slug },
    });
    if (existing) {
      return existing;
    }
    const ingredient = this.ingredientRepository.create({
      name,
      slug,
      image,
    });
    return this.ingredientRepository.save(ingredient);
  }
}
