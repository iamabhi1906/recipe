import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';

import { CreateRecipeDto } from './dto/create-recipe.dto';
import RecipeQueryDto from './dto/recipe-query.dto';
import { RecipesService } from './services/recipes.service';
import { type AuthenticatedRequest } from 'src/auth/interfaces/authenticated-request.interface';
import { JwtAuthGuard } from 'src/infra/guards/jwt.guard';

@Controller('recipes')
export class RecipesController {
  constructor(private readonly recipesService: RecipesService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @Body() createRecipeDto: CreateRecipeDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.recipesService.create(createRecipeDto, req.user.sub);
  }

  @Get()
  findAll(@Query() query: RecipeQueryDto) {
    return this.recipesService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') idOrSlug: string) {
    return this.recipesService.findOne(idOrSlug);
  }

  //   @Patch(':id')
  //   update(
  //     @Param('id') id: string,
  //     @Body() updateRecipeDto: UpdateRecipeDto,
  //     @Req() req: AuthenticatedRequest,
  //   ) {
  //     return this.recipesService.update(id, updateRecipeDto, req.user.sub);
  //   }

  //   @Delete(':id')
  //   remove(@Param('id') id: string, @Req() req: AuthenticatedRequest) {
  //     return this.recipesService.remove(id, req.user.sub);
  //   }
}
