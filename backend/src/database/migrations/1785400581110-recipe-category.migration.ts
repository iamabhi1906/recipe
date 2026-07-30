import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class RecipeCategoryMigration1785400581110 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'recipe_categories',
        columns: [
          {
            name: 'recipeId',
            type: 'integer',
            isPrimary: true,
          },
          {
            name: 'categoryId',
            type: 'integer',
            isPrimary: true,
          },
        ],
      }),
      true,
    );

    await queryRunner.createForeignKeys('recipe_categories', [
      new TableForeignKey({
        columnNames: ['recipeId'],
        referencedTableName: 'recipes',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
      new TableForeignKey({
        columnNames: ['categoryId'],
        referencedTableName: 'categories',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('recipe_categories');
    if (table) {
      await queryRunner.dropForeignKeys('recipe_categories', table.foreignKeys);
    }
    await queryRunner.dropTable('recipe_categories');
  }
}
