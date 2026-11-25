import { clubes } from './tareas.js'

// Marcas de ejemplo para mostrar la marca blanca: el mismo sistema con el nombre, el logo y el color de cada una.
// FIFA, CONMEBOL y UEFA se usan sólo como ejemplos ilustrativos (no son clientes de Weball; lo aclara el pie de página).
// Logos en public/ejemplos/. `logoBlanco` (opcional): versión blanca para los fondos de color (barra lateral, ingreso e ícono de la app).
export const marcas = [
  { nombre: 'FIFA', sigla: 'FIFA', pais: 'Internacional', color: '#2c4f85', logo: './ejemplos/fifa.png', logoBlanco: './ejemplos/fifa-blanco.png' },
  { nombre: 'CONMEBOL', sigla: 'CSF', pais: 'Sudamérica', color: '#0b5fae', logo: './ejemplos/conmebol.png', logoBlanco: './ejemplos/conmebol-blanco.png' },
  { nombre: 'UEFA', sigla: 'UEFA', pais: 'Europa', color: '#d8222a', logo: './ejemplos/uefa.png', logoBlanco: './ejemplos/uefa.png' },
]

// Equipos que aparecen en los mockups (partidos, historias, club del jugador). El primero es "tu equipo".
// Cada marca puede traer los suyos (`equipos`); si no, se usan clubes de ligas que juegan con Weball.
const club = (id) => ({ nombre: clubes[id].nombre, escudo: `./clubes/${clubes[id].escudo}.png` })
const clubesEjemplo = ['moron', 'villaluro', 'kimberley', 'pacifico', 'allboys', 'boca', 'river', 'racing', 'independiente', 'sanlorenzo'].map(club)

const sel = (nombre, archivo) => ({ nombre, escudo: `./ejemplos/fifa/${archivo}` })
marcas[0].torneo = 'Copa Internacional'
marcas[0].fase = 'Fase de grupos · Fecha 2'
marcas[0].categorias = ['Mayores Masculino', 'Sub 23 Masculino', 'Sub 20 Masculino', 'Sub 17 Masculino', 'Mayores Femenino', 'Sub 20 Femenino', 'Sub 17 Femenino', 'Futsal Masculino', 'Futsal Femenino']
marcas[0].equipos = [
  sel('Argentina', 'argentina.svg'),
  sel('Brasil', 'brasil.png'),
  sel('Alemania', 'alemania.png'),
  sel('Francia', 'francia.png'),
  sel('España', 'espana.png'),
]

export const equiposDe = (marca) => marca.equipos || clubesEjemplo

const club2 = (nombre, archivo) => ({ nombre, escudo: `./ejemplos/uefa/${archivo}` })
marcas[2].torneo = 'Copa de Clubes'
marcas[2].fase = 'Fase de liga · Fecha 3'
marcas[2].equipos = [
  club2('Real Madrid', 'real-madrid.webp'),
  club2('Barcelona', 'barcelona.webp'),
  club2('Arsenal', 'arsenal.webp'),
  club2('Inter', 'inter.webp'),
  club2('Milan', 'milan.webp'),
]

const club3 = (nombre, archivo) => ({ nombre, escudo: `./ejemplos/conmebol/${archivo}` })
marcas[1].torneo = 'Copa Continental'
marcas[1].fase = 'Fase de grupos · Fecha 4'
marcas[1].equipos = [
  club3('Boca Juniors', 'boca.webp'),
  club3('Flamengo', 'flamengo.webp'),
  club3('Peñarol', 'penarol.png'),
  club3('Palmeiras', 'palmeiras.webp'),
]
