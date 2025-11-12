import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import * as bcrypt from 'bcrypt';
import { UserInfo } from 'src/user/entity/user-info.entity';
import { Todo } from 'src/todo/enitity/todo.entity';

@Entity()
export class User extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100, unique: true })
  username: string;

  @Column({ type: 'varchar', length: 100 })
  password: string;

  @Column()
  salt: string;

  @OneToMany((type) => Todo, (todo) => todo.user, { eager: true })
  todos: Todo[];

  @OneToOne(type => UserInfo, { eager: true })
  @JoinColumn()
  userInfo: UserInfo;

  async validatePassword(password: string): Promise<boolean> {
    const hash = await bcrypt.hash(password, this.salt);
    return hash === this.password;
  }
}
