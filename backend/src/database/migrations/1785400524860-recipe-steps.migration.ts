import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class RecipeStepsMigration1785400524860 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'recipe_steps',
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
            name: 'stepNumber',
            type: 'integer',
            isNullable: false,
          },
          {
            name: 'instruction',
            type: 'text',
            isNullable: false,
          },
          {
            name: 'image',
            type: 'varchar',
            isNullable: true,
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

    await queryRunner.createForeignKey(
      'recipe_steps',
      new TableForeignKey({
        columnNames: ['recipeId'],
        referencedTableName: 'recipes',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('recipe_steps');

    const foreignKey = table?.foreignKeys.find((fk) =>
      fk.columnNames.includes('recipeId'),
    );

    if (foreignKey) {
      await queryRunner.dropForeignKey('recipe_steps', foreignKey);
    }

    await queryRunner.dropTable('recipe_steps');
  }
}
