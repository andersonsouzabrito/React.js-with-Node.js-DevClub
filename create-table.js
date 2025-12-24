import { sql } from './db.js'

//sql `DROP TABLE IF EXISTS usuarios`.then(() => { console.log('Usuários apagados') })

sql`
   CREATE TABLE usuarios (
        id    TEXT PRIMARY KEY,
        name  TEXT,    
        idade INTEGER,
        email TEXT
    );
`.then(() => { console.log('Usuário criado') })