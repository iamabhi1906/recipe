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
      {
        name: 'Ginger Garlic Paste',
        slug: 'ginger-garlic-paste',
        image:
          'http://localhost:5050/public/ingredients/576ae154-03d8-432c-b795-7fa7b9953072.jpg',
      },
      {
        name: 'Chole Masala',
        slug: 'chole-masala',
      },
      {
        name: 'Red Chili Powder',
        slug: 'red-chili-powder',
        image:
          'http://localhost:5050/public/ingredients/52fda8f6-ed7d-456a-b8e2-439b747f7cab.jpg',
      },
      {
        name: 'Turmeric',
        slug: 'turmeric',
        image:
          'http://localhost:5050/public/ingredients/e2bd450a-6d12-4b97-af55-6da96d8ff39b.webp',
      },
      {
        name: 'Coriander Leaves',
        slug: 'coriander-leaves',
        image:
          'http://localhost:5050/public/ingredients/eca926c6-b1c5-4ced-873f-93536f5c9654.webp',
      },
      {
        name: 'Green Peas',
        slug: 'green-peas',
        image:
          'http://localhost:5050/public/ingredients/51ca5568-4d93-4263-b755-ba854727a74b.jpg',
      },
    ];

    await repository.upsert(ingredients, ['slug']);
  }
}
