import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

function AsignarCita() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        nombrePaciente: '',
        tipoDocumento: 'Cédula de ciudadanía',
        numeroIdentificacion: '',
        fechaCita: '',
        horaCita: '',
        doctorDisponible: '', // Almacenará el ID del doctor
        numeroContacto: '',
        correoElectronico: ''
    });

    const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });
    const [doctores, setDoctores] = useState([]);

    useEffect(() => {
        const fetchDoctores = async () => {
            try {
                const response = await fetch('http://localhost:8080/doctores');
                if (response.ok) {
                    const data = await response.json();
                    setDoctores(data);
                }
            } catch (error) {
                console.error("Error cargando doctores", error);
            }
        };
        fetchDoctores();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleContinuar = async () => {
        // Validar que no haya campos vacíos
        for (const key in formData) {
            if (formData[key] === '') {
                setMensaje({ texto: 'Por favor, complete todos los campos.', tipo: 'error' });
                return;
            }
        }

        try {
            // Adaptar el formato de la cita para alinearse con el objeto esperado en el Backend
            const citaAEnviar = {
                ...formData,
                doctor: { id: formData.doctorDisponible }
            };

            const response = await fetch('http://localhost:8080/citas', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(citaAEnviar)
            });

            if (response.ok) {
                setMensaje({ texto: 'Cita asignada exitosamente e insertada en la base de datos.', tipo: 'exito' });
                setTimeout(() => navigate('/seleccion'), 1500);
            } else if (response.status === 409) {
                const errorMsg = await response.text();
                setMensaje({ texto: 'No disponible: ' + errorMsg, tipo: 'error' });
            } else {
                setMensaje({ texto: 'Ocurrió un error al intentar asignar la cita en el servidor.', tipo: 'error' });
            }
        } catch (error) {
            console.error('Error al guardar la cita:', error);
            setMensaje({ texto: 'Error al conectar con el servidor.', tipo: 'error' });
        }
    };

    const handleRegresar = () => {
        navigate('/seleccion');
    };

    // Calculo de horas disponibles dinámicamente
    const doctorSeleccionado = doctores.find(doc => doc.id.toString() === formData.doctorDisponible.toString());
    
    let horasDisponiblesList = [];
    if (doctorSeleccionado && formData.fechaCita) {
        // En caso de que el doctor ya tenga la propiedad configurada o default
        const horasTotalesStr = doctorSeleccionado.horasDisponibles || "08:00,09:00,10:00,11:00,14:00,15:00,16:00,17:00";
        const horasArray = horasTotalesStr.split(',');

        // Buscar todas las horas ocupadas en esa fecha especifica
        const horasOcupadas = doctorSeleccionado.citas
            ? doctorSeleccionado.citas
                .filter(cita => cita.fechaCita === formData.fechaCita)
                .map(cita => cita.horaCita)
            : [];

        // Horas libres son las totales menos las ocupadas
        horasDisponiblesList = horasArray.filter(hora => !horasOcupadas.includes(hora));
    }

    return (
        <div className="asignar-cita-page">
            <div className="asignar-cita-container">

                {/* Título superior */}
                <h1 className="page-title">Asignación de cita médica</h1>

                {/* Contenedor principal */}
                <div className="form-container">
                    <h2 className="form-title">Diligenciar datos del paciente</h2>

                    {mensaje.texto && (
                        <div className={`alerta-mensaje ${mensaje.tipo === 'error' ? 'alerta-error' : 'alerta-exito'}`}>
                            {mensaje.texto}
                        </div>
                    )}

                    <div className="form-grid">
                        <div className="form-field">
                            <label>Nombre completo del paciente:</label>
                            <input
                                type="text"
                                name="nombrePaciente"
                                value={formData.nombrePaciente}
                                onChange={handleChange}
                                placeholder="Ej: Juan Pérez"
                            />
                        </div>

                        {/* Fila 1 */}
                        <div className="form-field">
                            <label>Tipo de documento:</label>
                            <select
                                name="tipoDocumento"
                                value={formData.tipoDocumento}
                                onChange={handleChange}
                            >
                                <option>Cédula de ciudadanía</option>
                                <option>Tarjeta de identidad</option>
                                <option>Cédula de extranjería</option>
                                <option>Pasaporte</option>
                            </select>
                        </div>

                        <div className="form-field">
                            <label>Número de identificación:</label>
                            <input
                                type="text"
                                name="numeroIdentificacion"
                                value={formData.numeroIdentificacion}
                                onChange={handleChange}
                                placeholder="1094989765"
                            />
                        </div>

                        {/* Fila 2 */}
                        <div className="form-field">
                            <label>Doctor disponible:</label>
                            <select
                                name="doctorDisponible"
                                value={formData.doctorDisponible}
                                onChange={handleChange}
                            >
                                <option value="">Seleccione un doctor</option>
                                {doctores.map(doc => (
                                    <option key={doc.id} value={doc.id}>
                                        {doc.nombre} - {doc.especialidad}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-field">
                            <label>Fecha para la cita:</label>
                            <input
                                type="date"
                                name="fechaCita"
                                value={formData.fechaCita}
                                onChange={handleChange}
                                disabled={!formData.doctorDisponible}
                                style={(!formData.doctorDisponible) ? {backgroundColor: '#f0f0f0', cursor: 'not-allowed'} : {}}
                            />
                            {!formData.doctorDisponible && (
                                <span style={{color: '#666', fontSize: '13px', marginTop: '4px'}}>Seleccione doctor primero</span>
                            )}
                        </div>

                        <div className="form-field">
                            <label>Hora para la cita:</label>
                            <select
                                name="horaCita"
                                value={formData.horaCita}
                                onChange={handleChange}
                                disabled={!formData.fechaCita || !formData.doctorDisponible}
                                style={(!formData.fechaCita || !formData.doctorDisponible) ? {backgroundColor: '#f0f0f0', cursor: 'not-allowed'} : {}}
                            >
                                <option value="">Seleccione hora...</option>
                                {horasDisponiblesList.map(hora => (
                                    <option key={hora} value={hora}>{hora}</option>
                                ))}
                            </select>
                            {(!formData.fechaCita || !formData.doctorDisponible) && (
                                <span style={{color: '#666', fontSize: '13px', marginTop: '4px'}}>Seleccione doctor y fecha primero</span>
                            )}
                            {(formData.fechaCita && formData.doctorDisponible && horasDisponiblesList.length === 0) && (
                                <span style={{color: '#dc3545', fontSize: '13px', marginTop: '4px', fontWeight: 'bold'}}>¡Sin horarios disponibles ese día!</span>
                            )}
                        </div>

                        <div className="form-field">
                            <label>Número de contacto:</label>
                            <input
                                name="numeroContacto"
                                value={formData.numeroContacto}
                                onChange={handleChange}
                                placeholder="3109854321"
                            />
                        </div>

                        <div className="form-field">
                            <label>Correo electrónico:</label>
                            <input
                                type="email"
                                name="correoElectronico"
                                value={formData.correoElectronico}
                                onChange={handleChange}
                                placeholder="ejemplo@email.com"
                            />
                        </div>
                    </div>

                    {/* Botones */}
                    <div className="form-actions">
                        <button
                            className="btn-secondary"
                            onClick={handleRegresar}
                        >
                            Regresar
                        </button>
                        <button
                            className="btn-primary"
                            onClick={handleContinuar}
                        >
                            Continuar
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default AsignarCita;