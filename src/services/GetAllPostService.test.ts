import { GetAllPostService } from './GetAllPostService'
import { PostRepository } from '../repositories/PostRepository'
import { getMockContentList } from '../__mocks__/mockContentList'

describe('GetAllPostService', () => {
  it('retorna todos os posts', async () => {
    const mockPostList = getMockContentList()
    
    const postRepositoryMock = {
      getAll: jest.fn().mockResolvedValue(mockPostList)
    } as unknown as PostRepository

    const service = new GetAllPostService(postRepositoryMock)
    const posts = await service.execute()

    expect(postRepositoryMock.getAll).toHaveBeenCalledTimes(1)
    expect(posts).toEqual(mockPostList)
  })

  it('retorna lista vazia dos posts', async () => {
    const postRepositoryMock = {
      getAll: jest.fn().mockResolvedValue([])
    } as unknown as PostRepository

    const service = new GetAllPostService(postRepositoryMock)
    const posts = await service.execute()

    expect(postRepositoryMock.getAll).toHaveBeenCalledTimes(1)
    expect(posts).toEqual([])
  })

  it('lança erro quando o repositório falha', async () => {
    const postRepositoryMock = {
      getAll: jest.fn().mockRejectedValue(new Error('Falha no banco'))
    } as unknown as PostRepository

    const service = new GetAllPostService(postRepositoryMock)

    await expect(service.execute()).rejects.toThrow(new Error('Falha no banco'))
    expect(postRepositoryMock.getAll).toHaveBeenCalledTimes(1)
  })
})