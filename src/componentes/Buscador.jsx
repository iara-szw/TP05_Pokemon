import { useState } from 'react'
import Boton from './Boton.jsx'
import Input from './input.jsx'
import BuscarPokemon from './API.jsx'
import './Buscador.css'

function Buscador({ onSearch, onError }) {
  const [nombreBuscar, setNombreBuscar] = useState('')
  const [cargando, setCargando] = useState(false)

  const handleBuscar = async () => {
    const nombre = (nombreBuscar || '').trim().toLowerCase()
    if (!nombre) {
      const msg = 'Ingresa un nombre de pokemon para buscar'
      if (onError) onError(msg)
      if (onSearch) onSearch(null)
      return
    }

    if (onError) onError('')
    setCargando(true)
    if (onSearch) onSearch(null)

    try {
      const resultado = await BuscarPokemon(nombre)
      if (onSearch) onSearch(resultado)
      if (onError) onError('')
    } catch (err) {
      const msg = 'Pokémon no encontrado. Verifica el nombre e intenta de nuevo.'
      if (onSearch) onSearch(null)
      if (onError) onError(msg)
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
    <>
    <div className="search-container">
      <Input name="nombreBuscar" onChange={(e) => setNombreBuscar(e.target.value)} onKeyDown={handleKeyDown} />
      <Boton onClick={handleBuscar} text="Buscar" />

    
    </div>
      {cargando && <div className="cargando">Cargando...</div>}
      </> 
  )
}

export default Buscador