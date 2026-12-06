import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LoginForm from './components/LoginForm';
import LibroForm from './components/LibroForm';
import LibroList from './components/LibroList';
import { getLibros, crearLibro, actualizarLibro, eliminarLibro } from './services/api';

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [usuario, setUsuario] = useState(() => {
    const guardado = localStorage.getItem('usuario');
    return guardado ? JSON.parse(guardado) : null;
  });
  const [libros, setLibros] = useState([]);
  const [libroEditando, setLibroEditando] = useState(null);
  const [error, setError] = useState('');

  const cargarLibros = async (jwtToken) => {
    if (!jwtToken) return;
    setError('');
    try {
      const data = await getLibros(jwtToken);
      if (data.ok) {
        setLibros(data.libros);
      } else {
        setError(data.mensaje || 'Error al obtener libros');
      }
    } catch (err) {
      setError('No se pudo conectar con el servidor Backend.');
    }
  };

  useEffect(() => {
    if (token) {
      cargarLibros(token);
    }
  }, [token]);

  const handleLoginSuccess = (data) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('usuario', JSON.stringify(data.usuario));
    setToken(data.token);
    setUsuario(data.usuario);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setToken('');
    setUsuario(null);
    setLibros([]);
    setLibroEditando(null);
    setError('');
  };

  const handleGuardarLibro = async (datosLibro) => {
    setError('');
    try {
      if (libroEditando) {
        const data = await actualizarLibro(libroEditando.id, datosLibro, token);
        if (data.ok) {
          setLibros(libros.map((l) => (l.id === libroEditando.id ? data.libro : l)));
          setLibroEditando(null);
        } else {
          setError(data.mensaje || 'Error al actualizar');
        }
      } else {
        const data = await crearLibro(datosLibro, token);
        if (data.ok) {
          setLibros([...libros, data.libro]);
        } else {
          setError(data.mensaje || 'Error al crear');
        }
      }
    } catch (err) {
      setError('Error de conexión con el servidor.');
    }
  };

  const handleEliminarLibro = async (id) => {
    setError('');
    try {
      const data = await eliminarLibro(id, token);
      if (data.ok) {
        setLibros(libros.filter((l) => l.id !== id));
        if (libroEditando?.id === id) {
          setLibroEditando(null);
        }
      } else {
        setError(data.mensaje || 'Error al eliminar');
      }
    } catch (err) {
      setError('Error de conexión con el servidor.');
    }
  };

  return (
    <div>
      <Navbar usuario={usuario} onLogout={handleLogout} />

      {!token ? (
        <LoginForm onLoginSuccess={handleLoginSuccess} />
      ) : (
        <main className="container">
          {error && <div className="alerta-error">{error}</div>}

          {usuario?.rol === 'lector' && (
            <div className="aviso-lector">
              Modo Lectura: Has ingresado con rol <strong>LECTOR</strong>. Solo puedes consultar la disponibilidad de libros.
            </div>
          )}

          {usuario?.rol === 'admin' && (
            <LibroForm
              onGuardar={handleGuardarLibro}
              libroEditando={libroEditando}
              onCancelarEdicion={() => setLibroEditando(null)}
            />
          )}

          <LibroList
            libros={libros}
            rol={usuario?.rol}
            onEditar={(libro) => setLibroEditando(libro)}
            onEliminar={handleEliminarLibro}
          />
        </main>
      )}
    </div>
  );
}

export default App;
