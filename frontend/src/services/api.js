const API_URL = 'http://localhost:3000/api';

export async function loginRequest(correo, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ correo, password })
  });
  return res.json();
}

export async function getLibros(token) {
  const res = await fetch(`${API_URL}/libros`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.json();
}

export async function crearLibro(libro, token) {
  const res = await fetch(`${API_URL}/libros`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      titulo: libro.titulo,
      autor: libro.autor,
      categoria: libro.categoria,
      disponible: libro.disponible
    })
  });
  return res.json();
}

export async function actualizarLibro(id, libro, token) {
  const res = await fetch(`${API_URL}/libros/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(libro)
  });
  return res.json();
}

export async function eliminarLibro(id, token) {
  const res = await fetch(`${API_URL}/libros/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.json();
}
