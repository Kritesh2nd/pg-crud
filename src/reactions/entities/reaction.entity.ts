import { Comment } from 'src/comments/entities/comment.entity';
import { Post } from 'src/posts/entities/post.entity';
import { User } from 'src/users/entities/user.entity';
import { Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'reactions' })
export class Reaction {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.reactions, {
    nullable: false,
  })
  userId: User;

  @ManyToOne(() => Post, (post) => post.reactions, {
    nullable: false,
  })
  postId: Post;

  @ManyToOne(() => Comment, (comment) => comment.reactions, {
    nullable: false,
  })
  commentId: Comment;
}
