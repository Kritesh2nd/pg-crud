import { Analytics } from 'src/analytics/entities/analytics.entity';
import { Comment } from 'src/comments/entities/comment.entity';
import { Reaction } from 'src/reactions/entities/reaction.entity';
import { User } from 'src/users/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'posts' })
export class Post {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  title: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  content: string;

  @Column({ type: 'simple-array', nullable: false })
  tags: string[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.posts, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  userId: User;

  @OneToMany(() => Comment, (comment) => comment.postId)
  comments: Comment[];

  @OneToMany(() => Reaction, (reaction) => reaction.postId)
  reactions: Reaction[];

  @OneToMany(() => Analytics, (analytics) => analytics.postId)
  analytics: Reaction[];
}
