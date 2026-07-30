import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { Repository } from 'typeorm';
import CategoryQueryDTO from './dto/category-query.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async findCategories(query: CategoryQueryDTO) {
    const { page = 1, limit = 10, search } = query;
    const queryBuilder = this.categoryRepository
      .createQueryBuilder('category')
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('category.name', 'ASC');
    if (search) {
      queryBuilder.where('LOWER(category.name) LIKE LOWER(:search)', {
        search: `%${search}%`,
      });
    }
    const [categories, total] = await queryBuilder.getManyAndCount();
    return {
      data: categories,
      meta: {
        page,
        limit,
        total,
      },
    };
  }

  async findCategoryById(id: number) {
    return await this.categoryRepository.findOne({
      where: { id: id },
    });
  }
}
