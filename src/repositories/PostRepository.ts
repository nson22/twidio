import { EntityRepository, EntityManager } from 'typeorm'
import { Post } from '../entities/Post'

@EntityRepository(Post)
export class PostRepository {
  private manager: EntityManager;

  constructor(manager: EntityManager) {
    this.manager = manager
  }

  getAll = async (): Promise<Array<Post>> => {
    const posts: Post[] = await this.manager.find(Post)

    return posts
  }

  save = async (post: Post): Promise<Post> => {
    const newPost: Post = await this.manager.save(post)

    return newPost
  }

  findOne = async (id: string): Promise<Post> => {
    const post: Post = await this.manager.findOne(Post, id)

    if (!post) {
      throw new Error("Post não encontrado.");
    }

    return post
  }

  update = async (id: string, content: string): Promise<Post> => {
    const post = await this.findOne(id)
    return await this.manager.save(Post, { ...post, content })
  }

  delete = async (id: string): Promise<void> => {
    const post = await this.findOne(id)
    await this.manager.delete(Post, post.post_id)
  }
}