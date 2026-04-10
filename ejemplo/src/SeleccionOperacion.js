import React from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

function SeleccionOperacion() {
    const navigate = useNavigate();

    return (
        <div className="App">
            <div className="so-container">

                {/* IZQUIERDA */}
                <div className="so-left">
                    <h1 className="so-title">Hola, Nombre de Operador</h1>

                    <img
                        src="https://static.vecteezy.com/system/resources/previews/003/486/443/non_2x/medical-call-center-operator-at-work-free-vector.jpg"
                        className="so-operador-img"
                        alt="foto-operador"
                    />
                    <button
                        onClick={() => navigate('/')}
                        className="btn-cerrar"
                    >
                        Cerrar Sesión
                    </button>
                </div>

                {/* DERECHA */}
                <div className="so-right">
                    <h2 className="so-subtitle">Seleccione una operación a realizar:</h2>

                    <ul className="so-list">
                        <li>
                            <button
                                onClick={() => navigate('/asignar-cita')}
                                className="so-link"
                            >
                                Asignación de cita médica
                            </button>
                        </li>

                        <li>
                            <button
                                onClick={() => navigate('/cancelar-cita')}
                                className="so-link"
                            >
                                Cancelación de cita médica
                            </button>
                        </li>

                        <li>
                            <button
                                onClick={() => navigate('/verificar-cita')}
                                className="so-link"
                            >
                                Verificación de cita médica
                            </button>
                        </li>
                    </ul>
                </div>

            </div>
        </div>
    );
}

export default SeleccionOperacion;
