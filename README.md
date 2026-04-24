📘 Mini Pokédex Web

Aplicación web que permite buscar información de Pokémon consumiendo una API externa de PokeApi.
El proyecto fue inicialmente planteado en JavaScript puro, pero se desarrolló directamente en React para reutilizarlo en otros trabajos prácticos.

🚀 Funcionalidades

La aplicación permite:

🔍 Buscar un Pokémon por nombre
📦 Mostrar información del Pokémon:
Nombre
Imagen
Tipo(s)
Peso
Altura

Se utilizó la API pública:

https://pokeapi.co/api/v2/pokemon/{nombre}

Ejemplo:

https://pokeapi.co/api/v2/pokemon/pikachu

📥 Datos obtenidos:
name
sprites.front_default
weight
height
types

🧱 Estructura del proyecto

El proyecto está organizado en componentes reutilizables:
 ├── documentacion
 |        ├── Endpoints utilizados
 |        ├── Explicacion entrega 1

/src
 ├── components
 │    ├── Buscador.jsx
 │    ├── Input.jsx
 │    ├── Boton.jsx
 │    ├── CardPokemon.jsx
 |    |── (los respectivos stylesheets en css)
 |    ├── API.jsx
 |    ├── img
 |          ├── pokebola.png

 ├── App.jsx
 
🔹 Descripción
Buscador.jsx → maneja la búsqueda y estados (loading, error)
API.jsx → función para consumir la API con fetch
CardPokemon.jsx → muestra la información del Pokémon
Input / Boton → componentes reutilizables
CSS → estilos separados por componente

⚙️ Decisiones tomadas
Se utilizó React en lugar de JavaScript puro para:
reutilizar el proyecto en otros trabajos
mejorar la organización del código
separar responsabilidades en componentes
Se implementó async/await en lugar de .then() por claridad
Se separó la lógica de API en un archivo independiente (API.jsx) para:
mantener el código limpio
facilitar mantenimiento
Se evitó manipular el DOM directamente:
se usó el estado de React (useState) para render dinámico

⚠️ Dificultades encontradas
❗ Transformacion a React: problemas convirtiendo el proyecto original a uno con React debido a la separacion de cada elemento y las diferencias en los manejos de datos
❗ Error en la función de API: problemas para recibir el nombre indicado y usarlo para la API
❗ Manejo de errores: distinguir entre input vacío y Pokémon inexistente
