import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';
import { Category } from '../../categories/entities/category.entity';
export default class CategorySeeder implements Seeder {
  public async run(dataSource: DataSource): Promise<void> {
    const categoryRepository = dataSource.getRepository(Category);
    const categories = [
      { name: 'Breakfast', slug: 'breakfast' },
      { name: 'Lunch', slug: 'lunch' },
      { name: 'Dinner', slug: 'dinner' },
      { name: 'Dessert', slug: 'dessert' },
      { name: 'Snacks', slug: 'snacks' },
      { name: 'Drinks', slug: 'drinks' },
      { name: 'Salads', slug: 'salads' },
      { name: 'Soups', slug: 'soups' },
      { name: 'Vegetarian', slug: 'vegetarian' },
      { name: 'Vegan', slug: 'vegan' },
      { name: 'Chicken', slug: 'chicken' },
      { name: 'Seafood', slug: 'seafood' },
      { name: 'Pasta', slug: 'pasta' },
      { name: 'Pizza', slug: 'pizza' },
      { name: 'Indian', slug: 'indian' },
      { name: 'Chinese', slug: 'chinese' },
      { name: 'Italian', slug: 'italian' },
    ];

    await categoryRepository.upsert(categories, ['slug']);
  }
}
