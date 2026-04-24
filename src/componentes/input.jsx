import './input.css'

function Input({ value, onChange, onKeyDown, placeholder }) {
    return (
        <input
            type="text"
            name="pokemonName"
            placeholder={placeholder || 'Ingresa el nombre del Pokémon'}
            value={value}
            onChange={onChange}
            onKeyDown={onKeyDown}
        />
    )
}

export default Input