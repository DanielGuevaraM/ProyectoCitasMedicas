import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

function App() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMensaje({ texto: '', tipo: '' }); // limpiar previo

        // Validación básica
        if (!email || !password) {
            setMensaje({ texto: 'Por favor completa todos los campos', tipo: 'error' });
            return;
        }

        try {
            const response = await fetch('http://localhost:8080/usuarios/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password })
            });

            if (response.ok) {
                // Login exitoso
                const usuario = await response.json();
                console.log('Usuario logueado:', usuario);
                setMensaje({ texto: '¡Ingreso exitoso!', tipo: 'exito' });
                setTimeout(() => navigate('/seleccion'), 1000);
            } else {
                setMensaje({ texto: 'Email o contraseña incorrectos', tipo: 'error' });
            }
        } catch (error) {
            console.error('Error de conexión:', error);
            setMensaje({ texto: 'Error al conectar con el servidor.', tipo: 'error' });
        }
    };

    const handleForgotPassword = (e) => {
        e.preventDefault();
        setMensaje({ texto: 'Función de recuperación no implementada.', tipo: 'error' });
    };

    return (
        <div className="App">
            <header className="App-header">

                <img
                    src="https://static.vecteezy.com/system/resources/previews/003/486/443/non_2x/medical-call-center-operator-at-work-free-vector.jpg"
                    className="Operador"
                    alt="logo-operador"
                />

                <h1>Plataforma Operador</h1>

                {mensaje.texto && (
                    <div className={`alerta-mensaje ${mensaje.tipo === 'error' ? 'alerta-error' : 'alerta-exito'}`}>
                        {mensaje.texto}
                    </div>
                )}

                {/* --- FORMULARIO DE LOGIN --- */}
                <form className="login-box" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="tu@email.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <div className="remember">
                        <input
                            type="checkbox"
                            id="remember"
                            checked={remember}
                            onChange={(e) => setRemember(e.target.checked)}
                        />
                        <label htmlFor="remember">Recordarme</label>
                    </div>

                    <div className="actions">
                        <button type="submit" className="login-btn">Login</button>
                        <a
                            href="#"
                            className="forgot-link"
                            onClick={handleForgotPassword}
                        >Forgot password</a>
                    </div>
                </form>
                {/* --------------------------- */}

            </header>
        </div>
    );

}

export default App;