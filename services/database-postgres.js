import { randomUUID } from 'node:crypto'
import { sql } from '../db.js'

export class DatabasePostgres {

  async list() {
    const usuarios = await sql`
      SELECT id, name, idade, email FROM usuarios
    `
    return usuarios
  }

  async create(usuario) {
    const id = randomUUID()
    const { name, idade, email } = usuario

    await sql`
      insert into usuarios (id, name, idade, email)
      values (${id}, ${name}, ${idade}, ${email})
    `
    return { id, name, idade, email }
  }

  async update(id, usuario) {
    const { name, idade, email } = usuario

    await sql`
      update usuarios
         set name = ${name},
       idade = ${idade},
       email = ${email}
       where id = ${id}
    `
  }

  async delete(id) {
    await sql`delete from usuarios where id = ${id}`
  }
}