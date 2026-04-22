
import P from './P.jsx'

function CardPokemon({nombre, img, tipos,peso,altura}){
    return(
        <div class="pokemon-info" id="pokemon-info">
            <h2>{nombre}</h2>
            <img id="image" src={img} alt="Imagen del Pokémon"></img>
            <P nombre="Tipo(s)" id="tipos" info={tipos}></P>
            <P nombre="Peso" id="peso" texto="kg" info={peso}></P>
            <P nombre="Altura" id="altura" texto="m" info={altura}></P>

        </div>
        )

}

export default CardPokemon;
