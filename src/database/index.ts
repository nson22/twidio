import { Connection, createConnection, getConnectionOptions } from 'typeorm'

export default async (): Promise<Connection> => {
  const defaultOptions = await getConnectionOptions()

  if (process.env.NODE_ENV === 'test') {
    return createConnection(
      Object.assign(defaultOptions, {
        database: ':memory:',
        entities: ['src/entities/*.ts'],
        migrations: ['src/database/migrations/*.ts'],
        migrationsRun: true
      })
    )
  }

  return createConnection(defaultOptions)
}
