import { useState } from 'react'
import './App.css'
import Semaforo from './componets/Semaforo'

function App() {
  const [colorActual, setColorActual] = useState("rojo")

  const cambiarColor = (nuevoColor) => {
    setColorActual(nuevoColor)
  }

  return (
    <div className="app-container">
      <div className="full-width-container">
        <div className="main-card">
          <div className="card-header text-center">
            <h1 className="app-title">
              <i className="fas fa-traffic-light me-3"></i>
              Semáforo Interactivo
            </h1>
            <p className="app-subtitle">Controla el semáforo con los botones</p>
          </div>
          
          <div className="card-body text-center">
            <Semaforo colorActual={colorActual} />
            
            <div className="controls-section">
              <h5 className="mb-4">Selecciona un color:</h5>
              <div className="row g-3">
                <div className="col-12 col-md-4">
                  <button 
                    className={`btn btn-rojo ${colorActual === 'rojo' ? 'active' : ''}`}
                    onClick={() => cambiarColor("rojo")}
                  >
                    <i className="fas fa-circle me-2"></i>
                    Rojo
                  </button>
                </div>
                <div className="col-12 col-md-4">
                  <button 
                    className={`btn btn-amarillo ${colorActual === 'amarillo' ? 'active' : ''}`}
                    onClick={() => cambiarColor("amarillo")}
                  >
                    <i className="fas fa-circle me-2"></i>
                    Amarillo
                  </button>
                </div>
                <div className="col-12 col-md-4">
                  <button 
                    className={`btn btn-verde ${colorActual === 'verde' ? 'active' : ''}`}
                    onClick={() => cambiarColor("verde")}
                  >
                    <i className="fas fa-circle me-2"></i>
                    Verde
                  </button>
                </div>
              </div>
            </div>
            
            <div className="status-section">
              <div className="status-indicator">
                <span className="status-label">Estado actual:</span>
                <span className={`status-badge status-${colorActual}`}>
                  {colorActual.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
