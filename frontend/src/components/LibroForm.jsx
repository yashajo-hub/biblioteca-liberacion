import { useState, useEffect } from 'react';

function LibroForm({ onGuardar, libroEditando, onCancelarEdicion }) {
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [categoria, setCategoria] = useState('');
  const [disponible, setDisponible] = useState(true);

  useEffect(() => {
    if (libroEditando) {
      setTitulo(libroEditando.titulo || '');
      setAutor(libroEditando.autor || '');
      setCategoria(libroEditando.categoria || '');
      setDisponible(Boolean(libroEditando.disponible));
    } else {
      setTitulo('');
      setAutor('');
      setCategoria('');
      setDisponible(true);
    }
  }, [libroEditando]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar({
      titulo,
      autor,
      categoria,
      disponible
    });

    setTitulo('');
    setAutor('');
    setCategoria('');
    setDisponible(true);
  };

  return (
    <div className="card">
      <h3>{libroEditando ? 'Editar Libro' : 'Registrar Nuevo Libro'}</h3>
      <form onSubmit={handleSubmit} style={{ marginTop: '12px' }}>
        <div className="form-grid">
          <div className="form-group">
            <label>Título del Libro:</label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Autor:</label>
            <input
              type="text"
              value={autor}
              onChange={(e) => setAutor(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Categoría:</label>
            <input
              type="text"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              required
            />
          </div>
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={disponible}
            onChange={(e) => setDisponible(e.target.checked)}
          />
          Disponible para préstamo
        </label>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button type="submit" className="btn btn-primary">
            {libroEditando ? 'Actualizar Libro' : 'Guardar Libro'}
          </button>
          {libroEditando && (
            <button type="button" className="btn btn-secondary" onClick={onCancelarEdicion}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default LibroForm;
