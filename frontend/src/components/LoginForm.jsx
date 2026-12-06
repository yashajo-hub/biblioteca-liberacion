import { useState } from 'react';
import { loginRequest } from '../services/api';

function LoginForm({ onLoginSuccess }) {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const data = await loginRequest(correo, password);
      if (data.ok) {
        onLoginSuccess(data);
      } else {
        setError(data.mensaje || 'Credenciales incorrectas');
      }
    } catch (err) {
      setError('No se pudo conectar con el servidor Backend.');
    }
  };

  return (
    <div className="card login-box">
      <h2>Acceso a Biblioteca</h2>
      {error && <div className="alerta-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Correo Institucional:</label>
          <input
            type="email"
            placeholder="admin@biblioteca.com"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Contraseña:</label>
          <input
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary btn-full">
          Ingresar al Sistema
        </button>
      </form>

      <div className="credenciales-hint">
        <strong>Cuentas de prueba (data.json):</strong><br />
        Admin: admin@biblioteca.com / admin123<br />
        Lector: lector@biblioteca.com / lector123
      </div>
    </div>
  );
}

export default LoginForm;

