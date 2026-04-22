async function buscarPokemon(nombre) {
  const searchInput = document.getElementById('').value.toLowerCase();
    const pokemonCard = document.getElementById('pokemonCard');
    
    if (searchInput === '') {
        pokemonCard.style.display = 'none'; // Ocultar la card si no hay nada buscado
        return;
    }
    const url = `https://pokeapi.co/api/v2/pokemon/${nombre}`;
    const respuesta = await fetch(url);
    if (!respuesta.ok) {
        throw new Error('Pokémon no encontrado');
    }
    const datos = await respuesta.json();
    const pokemon = {nombre: '', imagen: '', peso: 0, altura: 0, tipos: 'none'};
    pokemon.nombre = datos.name.charAt(0).toUpperCase() + datos.name.slice(1);
    pokemon.imagen = datos.sprites.front_default;
    pokemon.peso = datos.weight / 10;
    pokemon.altura = datos.height / 10;
    pokemon.tipos = datos.types.map(t => t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1)).join(', ');
    return pokemon;
}
export default buscarPokemon;