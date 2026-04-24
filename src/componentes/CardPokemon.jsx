
import P from './P.jsx'
import './CardPokemon.css'

function CardPokemon({ pokemon, error }) {
    const visible = Boolean(pokemon || error)

    if (!visible) return null

    return (
        <div className="pokemon-info" id="pokemon-info" style={{ display: visible ? 'block' : 'none' }}>
            {error ? (
                <div className="error">{error}</div>
            ) : (
                <>
                    <h2>{pokemon.nombre}</h2>
                    <img id="image" src={pokemon.imagen} alt="Imagen del Pokémon" />
                    <P nombre="Tipo(s)" id="tipos" info={pokemon.tipos} />
                    <P nombre="Peso" id="peso" texto="kg" info={pokemon.peso} />
                    <P nombre="Altura" id="altura" texto="m" info={pokemon.altura} />
                </>
            )}
        </div>
    )
}

export default CardPokemon
