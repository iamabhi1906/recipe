import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class RecipeIngredientMigration1785400537955 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'recipe_ingredients',
        columns: [
          {
            name: 'id',
            type: 'integer',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'recipeId',
            type: 'integer',
            isNullable: false,
          },
          {
            name: 'ingredientId',
            type: 'integer',
            isNullable: false,
          },
          {
            name: 'quantity',
            type: 'varchar',
            isNullable: false,
          },
          {
            name: 'unit',
            type: 'varchar',
            isNullable: false,
          },
          {
            name: 'note',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'displayOrder',
            type: 'integer',
            default: 1,
          },
          {
            name: 'createdAt',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updatedAt',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
            onUpdate: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );

    await queryRunner.createForeignKeys('recipe_ingredients', [
      new TableForeignKey({
        columnNames: ['recipeId'],
        referencedTableName: 'recipes',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
      new TableForeignKey({
        columnNames: ['ingredientId'],
        referencedTableName: 'ingredients',
        referencedColumnNames: ['id'],
        onDelete: 'RESTRICT',
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('recipe_ingredients');
    if (table) {
      await queryRunner.dropForeignKeys(
        'recipe_ingredients',
        table.foreignKeys,
      );
    }
    await queryRunner.dropTable('recipe_ingredients');
  }
}
