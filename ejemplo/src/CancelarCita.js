import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';
import './Citas.css';

function CancelarCita() {
    const navigate = useNavigate();
    const [citas, setCitas] = useState([]);
    const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });
    const [citaACancelar, setCitaACancelar] = useState(null);
    
    // Estados para filtrado y paginación
    const [filtro, setFiltro] = useState('');
    const [paginaActual, setPaginaActual] = useState(1);
    const citasPorPagina = 5;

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
            console.error("Error de red", error);
        }
    };

    const handleCancelarCita = async (id) => {
        setCitaACancelar(null);

        try {
            const response = await fetch(`http://localhost:8080/citas/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                setMensaje({ texto: 'Cita cancelada exitosamente.', tipo: 'exito' });
                setTimeout(() => setMensaje({texto: '', tipo: ''}), 3000);
                const nuevasCitas = citas.filter(cita => cita.id !== id);
                setCitas(nuevasCitas);
                
                const totalFiltradas = nuevasCitas.filter(cumpleFiltro).length;
                if (totalFiltradas <= (paginaActual - 1) * citasPorPagina && paginaActual > 1) {
                    setPaginaActual(paginaActual - 1);
                }
            } else {
                setMensaje({ texto: 'Ocurrió un error al intentar cancelar la cita.', tipo: 'error' });
                setTimeout(() => setMensaje({texto: '', tipo: ''}), 3000);
            }
        } catch (error) {
            console.error('Error al cancelar la cita:', error);
            setMensaje({ texto: 'Error al conectar con el servidor.', tipo: 'error' });
            setTimeout(() => setMensaje({texto: '', tipo: ''}), 3000);
        }
    };

    const cumpleFiltro = (cita) => {
        const termino = filtro.toLowerCase();
        const docName = cita.doctor && cita.doctor.nombre ? cita.doctor.nombre.toLowerCase() : '';
        const docId = cita.numeroIdentificacion ? cita.numeroIdentificacion.toLowerCase() : '';
        const pacienteName = cita.nombrePaciente ? cita.nombrePaciente.toLowerCase() : '';
        return docName.includes(termino) || docId.includes(termino) || pacienteName.includes(termino);
    };

    const handleFiltroChange = (e) => {
        setFiltro(e.target.value);
        setPaginaActual(1);
    };

    const citasFiltradas = citas.filter(cumpleFiltro);
    const indexOfLastCita = paginaActual * citasPorPagina;
    const indexOfFirstCita = indexOfLastCita - citasPorPagina;
    const citasActuales = citasFiltradas.slice(indexOfFirstCita, indexOfLastCita);
    const totalPaginas = Math.ceil(citasFiltradas.length / citasPorPagina);

    return (
        <div className="cita-page">
            <div className="cita-form-container cita-form-container-lg">
                <h1 className="page-title" style={{ textAlign: 'center' }}>Cancelación de cita médica</h1>

                {/* MODAL DE CONFIRMACIÓN */}
                {citaACancelar && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <h3>Confirmar Cancelación</h3>
                            <p>¿Está seguro de que desea cancelar definitivamente esta cita médica?</p>
                            <div className="modal-actions">
                                <button className="btn-cancelar-secundario" onClick={() => setCitaACancelar(null)}>No, Volver</button>
                                <button className="btn-cancelar-accion-lg" onClick={() => handleCancelarCita(citaACancelar)}>Sí, Cancelar</button>
                            </div>
                        </div>
                    </div>
                )}

                <h2 className="form-title">Citas Asignadas</h2>

                {mensaje.texto && (
                    <div className={`alerta-mensaje ${mensaje.tipo === 'error' ? 'alerta-error' : 'alerta-exito'}`}>
                        {mensaje.texto}
                    </div>
                )}

                <div className="cita-search-container">
                    <input 
                        type="text" 
                        placeholder="Buscar por nombre, documento o doctor..." 
                        value={filtro}
                        onChange={handleFiltroChange}
                        className="cita-search-input cita-search-input-md"
                    />
                </div>

                {citasFiltradas.length === 0 ? (
                    <p className="cita-empty-state">
                        No se encontraron citas con esos criterios.
                    </p>
                ) : (
                    <div>
                        <div className="cita-table-container">
                            <table className="cita-table">
                                <thead>
                                    <tr>
                                        <th>Paciente</th>
                                        <th>Identificación</th>
                                        <th>Fecha</th>
                                        <th>Doctor</th>
                                        <th className="center">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {citasActuales.map(cita => (
                                        <tr key={cita.id}>
                                            <td>{cita.nombrePaciente || 'No especificado'}</td>
                                            <td>{cita.numeroIdentificacion}</td>
                                            <td>{cita.fechaCita} {cita.horaCita}</td>
                                            <td>{cita.doctor ? cita.doctor.nombre : 'No asignado'}</td>
                                            <td className="center">
                                                <button 
                                                    onClick={() => setCitaACancelar(cita.id)}
                                                    className="btn-cancelar-accion"
                                                >
                                                    Cancelar
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {totalPaginas > 1 && (
                            <div className="cita-pagination">
                                <button 
                                    onClick={() => setPaginaActual(paginaActual - 1)} 
                                    disabled={paginaActual === 1}
                                    className={`btn-paginacion ${paginaActual === 1 ? 'disabled' : 'active'}`}
                                >
                                    Anterior
                                </button>
                                
                                <span className="cita-paginacion-texto">
                                    Página {paginaActual} de {totalPaginas}
                                </span>
                                
                                <button 
                                    onClick={() => setPaginaActual(paginaActual + 1)} 
                                    disabled={paginaActual === totalPaginas}
                                    className={`btn-paginacion ${paginaActual === totalPaginas ? 'disabled' : 'active'}`}
                                >
                                    Siguiente
                                </button>
                            </div>
                        )}
                    </div>
                )}

                <div className="cita-actions">
                    <button 
                        className="btn-secondary" 
                        onClick={() => navigate('/seleccion')}
                    >
                        Regresar
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CancelarCita;
