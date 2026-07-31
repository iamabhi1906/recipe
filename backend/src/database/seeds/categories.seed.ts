import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';
import { Category } from '../../categories/entities/category.entity';
export default class CategorySeeder implements Seeder {
  public async run(dataSource: DataSource): Promise<void> {
    const categoryRepository = dataSource.getRepository(Category);
    const categories = [
      {
        name: 'Breakfast',
        slug: 'breakfast',
        image: 'http://localhost:5050/public/categories/breakfast.jpg',
      },
      {
        name: 'Lunch',
        slug: 'lunch',
        image: 'http://localhost:5050/public/categories/lunch.jpg',
      },
      {
        name: 'Dinner',
        slug: 'dinner',
        image: 'http://localhost:5050/public/categories/dinner.jpg',
      },
      {
        name: 'Dessert',
        slug: 'dessert',
        image: 'http://localhost:5050/public/categories/dessert.jpg',
      },
      {
        name: 'Snacks',
        slug: 'snacks',
        image: 'http://localhost:5050/public/categories/snacks.jpg',
      },
      {
        name: 'Drinks',
        slug: 'drinks',
        image: 'http://localhost:5050/public/categories/drinks.jpg',
      },
      {
        name: 'Salads',
        slug: 'salads',
        image: 'http://localhost:5050/public/categories/salads.jpg',
      },
      {
        name: 'Soups',
        slug: 'soups',
        image: 'http://localhost:5050/public/categories/soups.jpg',
      },
      {
        name: 'Vegetarian',
        slug: 'vegetarian',
        image: 'http://localhost:5050/public/categories/vegetarian.jpg',
      },
      {
        name: 'Vegan',
        slug: 'vegan',
        image: 'http://localhost:5050/public/categories/vegan.jpg',
      },
      {
        name: 'Seafood',
        slug: 'seafood',
        image: 'http://localhost:5050/public/categories/seafood.jpg',
      },
      {
        name: 'Pasta',
        slug: 'pasta',
        image: 'http://localhost:5050/public/categories/pasta.jpg',
      },
      {
        name: 'Pizza',
        slug: 'pizza',
        image: 'http://localhost:5050/public/categories/pizza.jpg',
      },
      {
        name: 'Indian',
        slug: 'indian',
        image: 'http://localhost:5050/public/categories/indian.jpg',
      },
      {
        name: 'Chinese',
        slug: 'chinese',
        image: 'http://localhost:5050/public/categories/chinese.jpg',
      },
      {
        name: 'Italian',
        slug: 'italian',
        image: 'http://localhost:5050/public/categories/italian.jpg',
      },
    ];

    await categoryRepository.upsert(categories, ['slug']);
  }
}
