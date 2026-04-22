import { useState } from 'react'
import Boton from './Boton.jsx'
import Input from './input.jsx'
import buscarPokemon from './API.jsx'
import './Buscador.css'
import CardPokemon from './CardPokemon.jsx'

function Buscador() {
  const [nombreBuscar, setNombreBuscar] = useState()
  const [pokemon, setPokemon] = useState()
  const [cargando, setCargando] = useState()
  const [error, setError] = useState()

  const handleBuscar = async () => {
    const nombre = nombreBuscar.trim().toLowerCase()
    if (!nombre) {
      setError('Ingresa un nombre de pokemon para buscar')
      setPokemon(null)
      return
    }

    setError('')
    setCargando(true)
    setPokemon(null)

    try {
      const resultado = await buscarPokemon(nombre)
      setPokemon(resultado)
    } catch {
      setError('Pokémon no encontrado. Verifica el nombre e intenta de nuevo.')
    } finally {
      setCargando(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleBuscar()
    }
  }

  return (
    <div className="search-container">
      <Input onChange={(e) => setNombreBuscar(e.target.value)} onKeyDown={handleKeyDown}/>
      <Boton onClick={handleBuscar} text="Buscar" />

      {cargando && <div className="cargando">Cargando...</div>}
      {error && <div className="error">{error}</div>}
    </div>
  )
}

export default Buscador