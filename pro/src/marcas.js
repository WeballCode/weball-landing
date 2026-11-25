// Marcas de ejemplo para mostrar la marca blanca: el mismo sistema con el nombre, el logo y el color de cada una.
// FIFA, CONMEBOL y UEFA se usan sólo como ejemplos ilustrativos (no son clientes de Weball; lo aclara el pie de página).
// Logos en public/ejemplos/. `ajuste`: 'cover' si el logo trae su propio fondo (se recorta en círculo), 'contain' si no.
export const marcas = [
  { nombre: 'FIFA', sigla: 'FIFA', pais: 'Internacional', color: '#2e5c99', logo: './ejemplos/fifa.png', ajuste: 'cover' },
  { nombre: 'CONMEBOL', sigla: 'CSF', pais: 'Sudamérica', color: '#1c96d8', logo: './ejemplos/conmebol.png', ajuste: 'contain' },
  { nombre: 'UEFA', sigla: 'UEFA', pais: 'Europa', color: '#d8222a', logo: './ejemplos/uefa.png', ajuste: 'contain' },
  { nombre: 'Tu liga', sigla: 'TL', pais: 'Argentina', color: '#1b74b8' },
]
