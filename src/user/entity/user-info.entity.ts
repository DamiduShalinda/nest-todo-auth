import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('user_info')
export class UserInfo extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'pet_name', type: 'varchar', length: 50, nullable: true })
  petName: string;

  @Column({ type: 'varchar', nullable: true })
  photo: string;

  @Column({ type: 'text', nullable: true })
  modifiedPhotos: string;

  @Column({ type: 'text', nullable: true })
  address: string;
}
