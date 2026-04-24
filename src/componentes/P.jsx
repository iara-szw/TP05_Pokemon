import './P.css'

function P({nombre,idNuevo,texto,info}){
    return(
        <p><strong>{nombre}:</strong>{info}<span id={idNuevo}></span>{texto}</p>
    )
}
export default P