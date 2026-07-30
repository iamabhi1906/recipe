import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';

import { Recipe } from '../../recipes/entities/recipe.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    unique: true,
    length: 100,
  })
  name!: string;

  @Column({
    unique: true,
    length: 120,
  })
  slug!: string;

  @Column({
    nullable: true,
  })
  image?: string;

  @ManyToMany(() => Recipe, (recipe) => recipe.categories)
  recipes!: Recipe[];
}
