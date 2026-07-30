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

  @Get('latest')
  getLatest(@Query('limit') limit?: number) {
    return this.recipesService.getLatest(limit ? +limit : 10);
  }

  @Get('popular')
  getPopular(@Query('limit') limit?: number) {
    return this.recipesService.getPopular(limit ? +limit : 10);
  }

  @Get('trending')
  getTrending(@Query('limit') limit?: number) {
    return this.recipesService.getTrending(limit ? +limit : 10);
  }

  @Get(':slug/related')
  getRelated(@Param('slug') slug: string, @Query('limit') limit?: number) {
    return this.recipesService.getRelated(slug, limit ? +limit : 5);
  }

  @Get(':id')
  findOne(@Param('id') idOrSlug: string) {
    return this.recipesService.findOne(idOrSlug, true);
  }
}
