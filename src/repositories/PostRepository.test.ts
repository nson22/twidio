import { Post } from '../entities/Post'
import getManagerMock from '../__mocks__/getEntityManagerMock'
import { getMockContentList } from '../__mocks__/mockContentList'
import { PostRepository } from './PostRepository'

describe('PostRepository', () => {
  const mockPostList: Post[] = getMockContentList()

  it('retorna todos os posts', async () => {
    const managerMock = await getManagerMock({
      findReturn: mockPostList
    })

    const postRepository = new PostRepository(managerMock)

    const result = await postRepository.getAll()

    expect(managerMock.find).toHaveBeenCalled()
    expect(result).toMatchObject(mockPostList)
  })

  it('retorna um post pelo seu id', async () => {
    const post = mockPostList[0]
    const managerMock = await getManagerMock({ findOneReturn: post })

    const postRepository = new PostRepository(managerMock)
    const result = await postRepository.findOne(post.post_id)

    expect(managerMock.findOne).toHaveBeenCalledWith(Post, post.post_id)
    expect(result).toEqual(post)
  })

  it('lançar exception caso não encontre o post por id', async () => {
    const managerMock = await getManagerMock({ findOneReturn: undefined })

    const postRepository = new PostRepository(managerMock)

    await expect(postRepository.findOne('id-inexistente')).rejects.toThrow(new Error('Post não encontrado.'))
  })

  it('atualiza o conteúdo de um post', async () => {
    const post = mockPostList[0]
    const updated = { ...post, content: 'Novo conteúdo' }
    const managerMock = await getManagerMock({ findOneReturn: post, saveReturn: updated })

    const postRepository = new PostRepository(managerMock)
    const result = await postRepository.update(post.post_id, 'Novo conteúdo')

    expect(managerMock.save).toHaveBeenCalledWith(Post, updated)
    expect(result).toEqual(updated)
  })

  it('não atualiza quando o post não existe', async () => {
    const managerMock = await getManagerMock({ findOneReturn: undefined })

    const postRepository = new PostRepository(managerMock)

    await expect(postRepository.update('id-inexistente', 'x'))
      .rejects.toThrow(new Error('Post não encontrado.'))
    expect(managerMock.save).not.toHaveBeenCalled()
  })

  it('apaga um post pelo id', async () => {
    const post = mockPostList[0]
    const managerMock = await getManagerMock({ findOneReturn: post })

    const postRepository = new PostRepository(managerMock)
    await postRepository.delete(post.post_id)

    expect(managerMock.delete).toHaveBeenCalledWith(Post, post.post_id)
  })

  it('não apaga quando o post não existe', async () => {
    const managerMock = await getManagerMock({ findOneReturn: undefined })

    const postRepository = new PostRepository(managerMock)

    await expect(postRepository.delete('id-inexistente'))
      .rejects.toThrow(new Error('Post não encontrado.'))
    expect(managerMock.delete).not.toHaveBeenCalled()
  })

  it('salva um novo post', async () => {
    const post = new Post('autor@email.com', 'Conteúdo do post')
    const managerMock = await getManagerMock({ saveReturn: post })

    const postRepository = new PostRepository(managerMock)
    const result = await postRepository.save(post)

    expect(managerMock.save).toHaveBeenCalledWith(post)
    expect(result).toEqual(post)
  })
})
