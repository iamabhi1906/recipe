import {
  Controller,
  Get,
  NotFoundException,
  Param,
  Query,
} from '@nestjs/common';
import CategoryQueryDTO from './dto/category-query.dto';
import { CategoriesService } from './categories.service';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoryService: CategoriesService) {}
  @Get()
  async getAllCategories(@Query() query: CategoryQueryDTO) {
    return await this.categoryService.findCategories(query);
  }

  @Get(':id')
  async getCategoriesById(@Param('id') id: string) {
    const category = await this.categoryService.findCategoryById(Number(id));
    if (!category)
      throw new NotFoundException(`Category with id:${id} not found`);
    return category;
  }
}
