import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';

import { Ingredient } from '../../ingredients/entities/ingredient.entity';

export default class IngredientSeeder implements Seeder {
  async run(dataSource: DataSource): Promise<void> {
    const repository = dataSource.getRepository(Ingredient);

    const ingredients = [
      {
        name: 'Salt',
        slug: 'salt',
      },
      {
        name: 'Sugar',
        slug: 'sugar',
      },
      {
        name: 'Black Pepper',
        slug: 'black-pepper',
      },
      {
        name: 'Garlic',
        slug: 'garlic',
      },
      {
        name: 'Ginger',
        slug: 'ginger',
      },
      {
        name: 'Onion',
        slug: 'onion',
      },
      {
        name: 'Tomato',
        slug: 'tomato',
      },
      {
        name: 'Potato',
        slug: 'potato',
      },
      {
        name: 'Carrot',
        slug: 'carrot',
      },
      {
        name: 'Chicken Breast',
        slug: 'chicken-breast',
      },
      {
        name: 'Egg',
        slug: 'egg',
      },
      {
        name: 'Milk',
        slug: 'milk',
      },
      {
        name: 'Butter',
        slug: 'butter',
      },
      {
        name: 'Cheese',
        slug: 'cheese',
      },
      {
        name: 'Olive Oil',
        slug: 'olive-oil',
      },
      {
        name: 'Rice',
        slug: 'rice',
      },
      {
        name: 'Flour',
        slug: 'flour',
      },
      {
        name: 'Pasta',
        slug: 'pasta',
      },
      {
        name: 'Lemon',
        slug: 'lemon',
      },
      {
        name: 'Honey',
        slug: 'honey',
      },
    ];

    await repository.upsert(ingredients, ['slug']);
  }
}
