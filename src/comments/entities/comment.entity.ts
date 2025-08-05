import { Post } from 'src/posts/entities/post.entity';
import { Reaction } from 'src/reactions/entities/reaction.entity';
import { User } from 'src/users/entities/user.entity';
import {
  Column,
  Entity,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'comments' })
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Post, (post) => post.comments, {
    nullable: false,
  })
  postId: Post;

  @ManyToOne(() => User, (user) => user.comments, {
    nullable: false,
  })
  userId: User;

  //   parentId;

  @Column({ type: 'text', nullable: false })
  content: string;

  @OneToMany(() => Reaction, (reaction) => reaction.commentId)
  reactions: Reaction[];
}
