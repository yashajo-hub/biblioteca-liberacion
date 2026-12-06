function LibroItem({ libro, rol, onEditar, onEliminar }) {
  return (
    <tr>
      <td>{libro.id}</td>
      <td>{libro.titulo}</td>
      <td>{libro.autor}</td>
      <td>{libro.categoria}</td>
      <td>
        <span className={libro.disponible ? 'estado-disp' : 'estado-prest'}>
          {libro.disponible ? 'Disponible' : 'Prestado'}
        </span>
      </td>
      {rol === 'admin' && (
        <td className="acciones-cell">
          <button className="btn btn-warning" onClick={() => onEditar(libro)}>
            Editar
          </button>
          <button className="btn btn-danger" onClick={() => onEliminar(libro.id)}>
            Eliminar
          </button>
        </td>
      )}
    </tr>
  );
}

export default LibroItem;
