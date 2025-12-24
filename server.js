import fastify from 'fastify'
import cors from '@fastify/cors'
import { DatabasePostgres } from './services/database-postgres.js'

const server     = fastify({ logger: true })
const database   = new DatabasePostgres()

await server.register(cors, {
  origin: ['http://localhost:5173'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
})

server.get('/usuarios', async () => {
   const usuarios = await database.list()
   
  return usuarios
})

server.post('/usuarios', async (request, reply) => {
   const { name, idade, email } = request.body

   await database.create({ name, idade, email })

  return reply.status(201).send()
})

server.delete('/usuarios/:id', async (request, reply) => {
  const { id } = request.params

  await database.delete(id)

  return reply.status(204).send()
})

server.listen({ port: 3333 }, () => {
  console.log('Servidor rodando em http://localhost:3333')
})
