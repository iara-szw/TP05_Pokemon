import { useState } from 'react'
import Buscador from './componentes/Buscador'
import './App.css'
import CardPokemon from './componentes/CardPokemon'

function App() {
  const [pokemon, setPokemon] = useState(null)
  const [error, setError] = useState('')

  return (
    <>
    
    <div className="container">
          <img src="src\componentes\img\pokebola.png" alt="Pokebola" />

      <Buscador onSearch={setPokemon} onError={setError} />
      <CardPokemon pokemon={pokemon} error={error} />
    </div>
    </>
  )
}

export default App
