async function buscarPokemon(nombre) {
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

document.addEventListener('DOMContentLoaded', () => {
    const nombreBuscar = document.getElementById('nombreBuscar');
    const cargando = document.getElementById('cargando');
    const error = document.getElementById('error');
    const pokemonInfo = document.getElementById('pokemon-info');
    const nameEl = document.getElementById('name');
    const imageEl = document.getElementById('image');
    const tiposEl = document.getElementById('tipos');
    const pesoEL = document.getElementById('peso');
    const alturaEl = document.getElementById('altura');

    const searchBtn = document.getElementById('search-btn');
    searchBtn.addEventListener('click', armarPokemon);
    nombreBuscar.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            armarPokemon();
        }
    });

    async function armarPokemon() {
        const name = nombreBuscar.value.trim();
        if (!name) {
            error.textContent = "Ingresa un nombre de pokemon para buscar";
            return;
        }

        pokemonInfo.style.display = 'none';
        error.style.display = 'none';
        cargando.style.display = 'block';

        try {
            const pokemon = await buscarPokemon(name);
            displayPokemon(pokemon);
            console.log(pokemon);
        } catch (err) {
            showError();
        } finally {
            cargando.style.display = 'none';
        }
    }

    function displayPokemon(pokemon) {
        nameEl.textContent = pokemon.nombre;
        imageEl.src = pokemon.imagen;
        tiposEl.textContent = pokemon.tipos;
        pesoEL.textContent = pokemon.peso;
        alturaEl.textContent = pokemon.altura;
        pokemonInfo.style.display = 'block';
    }

    function showError() {
        error.textContent = "Pokémon no encontrado. Verifica el nombre e intenta de nuevo.";
        error.style.display = 'block';
    }
});