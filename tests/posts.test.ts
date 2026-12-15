import request from 'supertest'
import { Connection } from 'typeorm'
import { app } from '../src/app'
import createConnection from '../src/database'
import { Post } from '../src/entities/Post'

describe('/posts', () => {
  let connection: Connection

  beforeAll(async () => {
    connection = await createConnection()
  })

  afterEach(async () => {
    await connection.getRepository(Post).clear()
  })

  afterAll(async () => {
    await connection.close()
  })

  it('Should return status 200 and an empty list when there are no posts', async () => {
    const response = await request(app).get('/v1/posts')

    expect(response.status).toBe(200)
    expect(response.body).toEqual([])
  })

  it('Should return status 200 and list of posts', async () => {
    const posts = [
      new Post('some@email.dio', 'Some tuit about that'),
      new Post('user@dio.me', 'User about DIO')
    ]
    await connection.getRepository(Post).save(posts)

    const response = await request(app).get('/v1/posts')

    expect(response.status).toBe(200)
    expect(response.body).toEqual(
      expect.arrayContaining(posts.map(post => ({ ...post })))
    )
    expect(response.body).toHaveLength(2)
  })
})
