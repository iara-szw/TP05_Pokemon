import { use, useState } from 'react'
import Buscador from './componentes/Buscador'
import CardPokemon from './componentes/CardPokemon'

function App() {
  const [pokemon, setPokemon] = useState(null);  
  return (
    <>
      <Buscador onSearch={setPokemon}></Buscador>
      <CardPokemon name={pokemon?.name} image={pokemon?.image} tipos={pokemon?.tipos} peso={pokemon?.peso} altura={pokemon?.altura}></CardPokemon>
    </>
  )
}

export default App
