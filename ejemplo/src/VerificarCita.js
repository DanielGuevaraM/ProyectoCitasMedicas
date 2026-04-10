import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';
import './Citas.css';

function VerificarCita() {
    const navigate = useNavigate();
    const [citas, setCitas] = useState([]);
    const [filtro, setFiltro] = useState('');
    const [busquedaRealizada, setBusquedaRealizada] = useState(false);

    useEffect(() => {
        fetchCitas();
    }, []);

    const fetchCitas = async () => {
        try {
            const response = await fetch('http://localhost:8080/citas');
            if (response.ok) {
                const data = await response.json();
                setCitas(data);
            } else {
                console.error("Error al obtener citas");
            }
        } catch (error) {
            console.error("Error de conexión", error);
        }
    };

    const handleBuscar = (e) => {
        e.preventDefault();
        setBusquedaRealizada(true);
    };

    const citasFiltradas = citas.filter(cita => {
        if (!filtro) return false;
        const termino = filtro.toLowerCase().trim();
        
        const docId = cita.numeroIdentificacion ? cita.numeroIdentificacion.toLowerCase() : '';
        const correo = cita.correoElectronico ? cita.correoElectronico.toLowerCase() : '';
        const nombre = cita.nombrePaciente ? cita.nombrePaciente.toLowerCase() : '';
        
        return docId.includes(termino) || correo.includes(termino) || nombre.includes(termino);
    });

    return (
        <div className="cita-page">
            <div className="cita-form-container cita-form-container-md">
                <h1 className="page-title" style={{ textAlign: 'center', marginBottom: '30px' }}>
                    Verificación de Citas Médicas
                </h1>
                
                <p className="cita-page-desc">
                    Ingresa el documento de identidad o correo para consultar la información detallada de la cita.
                </p>

                <form onSubmit={handleBuscar} className="cita-search-container-verificar">
                    <input 
                        type="text" 
                        placeholder="Escribe el nombre, documento o correo..." 
                        value={filtro}
                        onChange={(e) => {
                            setFiltro(e.target.value);
                            setBusquedaRealizada(false);
                        }}
                        className="cita-search-input cita-search-input-sm"
                        required
                    />
                    <button type="submit" className="cita-btn-buscar">
                        Buscar Cita
                    </button>
                </form>

                {busquedaRealizada && (
                    <div style={{marginTop: '20px'}}>
                        {citasFiltradas.length === 0 ? (
                            <div className="cita-empty-state-alert">
                                <strong>No se encontraron citas</strong> registradas con "{filtro}".
                            </div>
                        ) : (
                            <div>
                                <h3 className="cita-resultado-titulo">Detalles de {citasFiltradas.length > 1 ? 'las citas encontradas' : 'la cita encontrada'}:</h3>
                                <div className="cita-tarjetas-container">
                                    {citasFiltradas.map((cita) => (
                                        <div key={cita.id} className="cita-tarjeta">
                                            <div className="cita-tarjeta-grid">
                                                <div>
                                                    <p className="cita-tarjeta-label">Nombre del Paciente</p>
                                                    <p className="cita-tarjeta-valor">{cita.nombrePaciente || 'No especificado'}</p>
                                                </div>
                                                <div>
                                                    <p className="cita-tarjeta-label">Correo Electrónico</p>
                                                    <p className="cita-tarjeta-valor">{cita.correoElectronico || 'No asigando'}</p>
                                                </div>
                                                <div>
                                                    <p className="cita-tarjeta-label">Documento Identidad</p>
                                                    <p className="cita-tarjeta-valor">
                                                        {cita.tipoDocumento ? `${cita.tipoDocumento}: ` : ''} {cita.numeroIdentificacion}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="cita-tarjeta-label">Fecha y Hora Asignada</p>
                                                    <p className="cita-tarjeta-valor-large">{cita.fechaCita} {cita.horaCita}</p>
                                                </div>
                                                <div>
                                                    <p className="cita-tarjeta-label">Médico Tratante</p>
                                                    <p className="cita-tarjeta-valor">{cita.doctor ? `${cita.doctor.nombre} (${cita.doctor.especialidad})` : 'No asignado'}</p>
                                                </div>
                                                <div>
                                                    <p className="cita-tarjeta-label">Teléfono de Contacto</p>
                                                    <p className="cita-tarjeta-valor">{cita.numeroContacto || 'No especificado'}</p>
                                                </div>
                                                <div>
                                                    <p className="cita-tarjeta-label">Estado del Sistema</p>
                                                    <p className="cita-tarjeta-valor-success">
                                                        <span className="status-dot">●</span> Confirmada
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                <div className="cita-actions">
                    <button 
                        onClick={() => navigate('/seleccion')}
                        className="btn-secondary"
                    >
                        Regresar
                    </button>
                </div>
            </div>
        </div>
    );
}

export default VerificarCita;
