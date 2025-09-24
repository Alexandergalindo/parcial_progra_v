import './Semaforo.css'

function Semaforo({ colorActual }) {
  return (
    <div className="semaforo-container">
      <div className="semaforo-cuerpo">
        <div className={`luz-semaforo luz-roja ${colorActual === 'rojo' ? 'activa' : ''}`}></div>
        <div className={`luz-semaforo luz-amarilla ${colorActual === 'amarillo' ? 'activa' : ''}`}></div>
        <div className={`luz-semaforo luz-verde ${colorActual === 'verde' ? 'activa' : ''}`}></div>
      </div>
      <div className="semaforo-base"></div>
    </div>
  )
}

export default Semaforo
