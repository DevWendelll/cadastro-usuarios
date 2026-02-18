import './App.css'
import { useState } from 'react'

//COMPONENTE DO REACT - FUNÇÃO QUE RETORNA UM ELEMENTO JSX
//FORA DO RETURN - LÓGICA, VARIÁVEIS, FUNÇÕES, ETC
//DENTRO DO RETURN - O QUE VAI SER RENDERIZADO NA TELA

function App() {

  const [name, setName] = useState() //USERS - VARIÁVEL DE ESTADO PARA ARMAZENAR OS USUÁRIOS CADASTRADOS, SETUSERS - FUNÇÃO PARA ATUALIZAR O ESTADO 
  const [email, setEmail] = useState() //EMAIL - VARIÁVEL DE ESTADO PARA ARMAZENAR O EMAIL DO USUÁRIO, SETEMAIL - FUNÇÃO PARA ATUALIZAR O ESTADO
  const [age, setAge] = useState() //AGE - VARIÁVEL DE ESTADO PARA ARMAZENAR A IDADE DO USUÁRIO, SETAGE - FUNÇÃO PARA ATUALIZAR O ESTADO
  const [users, setUsers] = useState([]) //USERS - VARIÁVEL DE ESTADO PARA ARMAZENAR OS USUÁRIOS CADASTRADOS, SETUSERS - FUNÇÃO PARA ATUALIZAR O ESTADO
 
 //handlesubmit - FUNÇÃO PARA TRATAR O ENVIO DO FORMULÁRIO
  function handlesubmit(event) {
    event.preventDefault();
    
const newUser = {
        name,
        email,
        age,
    }
    setUsers(users=> [...users, newUser]) /*...spread operator - COPIA O ARRAY DE USUÁRIOS EXISTENTE E ADICIONA O NOVO USUÁRIO AO FINAL DO ARRAY*/
  }
  
  return (
    //CLASNAME - ATRIBUTO PARA ADICIONAR CLASSES CSS AO ELEMENTO
    <div className="app">
      <h1>Cadastro de Usuários</h1>
 
      <form onSubmit={handlesubmit}>
        <input type="text" 
        placeholder="Nome Completo"
        value={name} 
        onChange={event => setName(event.target.value)}/>

        <input type="email" 
        placeholder="Email"
        value={email} 
        onChange={event => setEmail(event.target.value)}/>

        <input type="number" 
        placeholder="Idade"
        value={age} 
        onChange={event => setAge(event.target.value)}/>

        <button type="submit">Cadastrar</button>

      </form>
      <div className="user-list">
        {/* user1, user2, user3 - VARIÁVEIS DE USUÁRIOS PARA RENDERIZAR A LISTA DE USUÁRIOS CADASTRADOS */}
        {users.map((user) => (
          <div>
            <p>{user.name}</p>
            <p>{user.email}</p>
            <p>{user.age}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
