import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Recipe } from 'src/recipes/entities/recipe.entity';
import { Favorite } from 'src/favorites/entities/favorite.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 100 })
  name!: string;

  @Column({
    unique: true,
    length: 255,
  })
  email!: string;

  @Column({
    select: false,
  })
  password!: string;

  @Column({
    nullable: true,
  })
  avatar?: string;

  @Column({
    default: false,
  })
  isVerified!: boolean;

  @OneToMany(() => Recipe, (recipe) => recipe.user)
  recipes!: Recipe[];

  @OneToMany(() => Favorite, (favorite) => favorite.user)
  favorites!: Favorite[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
