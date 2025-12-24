import { useEffect, useState, useRef } from 'react'
import './style.css'
import Trash from '../../assets/trash.svg'
import api from '../../services/api'

function Home() {

  const [users, setUsers] = useState([])

  const inputName  = useRef()
  const inputIdade = useRef()
  const inputEmail = useRef()

  async function buscaUsuarios() {
    try 
    {
      const response = await api.get('/usuarios')
      setUsers(Array.isArray(response.data) ? response.data : [])
    } 
    catch (error) 
    {
      console.error('Erro ao buscar usuários:', error)
      setUsers([])
    }
  }

  useEffect(() => {
    buscaUsuarios()
  }, [])

  async function criarUsuario() {
  await api.post('/usuarios', {
      name:  inputName.current.value,
      idade: inputIdade.current.value,
      email: inputEmail.current.value
    })

    await buscaUsuarios()

    inputName.current.value  = ''
    inputIdade.current.value = ''
    inputEmail.current.value = ''
  }

  async function deletarUsuario(id) {
    await api.delete(`/usuarios/${id}`)
    await buscaUsuarios()
  }

  return (

    <div className='container'>
      <form>
        <h1>Cadastro de Usuários</h1>
        <input placeholder='Nome' name='name' type='text' ref={inputName} />
        <input placeholder='Idade' name='idade' type='number' ref={inputIdade} />
        <input placeholder='E-mail' name='email' type='email' ref={inputEmail} />
        <button type='button' onClick={criarUsuario} >Cadastrar</button>
      </form>

      {users.length > 0 ? (
        users.map(user => (
          <div key={user.id} className='card'>
            <div>
              <p>Nome:  <span>{user.name}</span></p>
              <p>Idade: <span>{user.idade}</span></p>
              <p>Email: <span>{user.email}</span></p>
            </div>
            <button onClick={ () => deletarUsuario(user.id)}>
              <img src={Trash} style={{ width: '20px', height: '20px' }} />
            </button>
          </div>
        ))
      ) : (
        <p>Nenhum usuário encontrado.</p>
      )
      }
    </div>
  )
}

export default Home