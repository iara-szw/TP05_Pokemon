import './Boton.css' 
   function Boton({ onClick }){
    return (
            <button onClick={onClick}>Buscar</button>
        )
   }
export default Boton;