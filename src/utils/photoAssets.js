import marronFront from '../assets/front.png';
import marronBack from '../assets/back.png';
import sideLeftSrc from '../assets/side-left.png';
import sideRightSrc from '../assets/side-right.png';

// front/back de los colores nuevos se sirven desde /public/Images
// (deben existir en pobrefit-react/public/Images/... con estos nombres exactos)
export const COLOR_OPTIONS = [
  {
    id: 'marron',
    label: 'Marrón (Chancaca)',
    hex: '#8a5a2e',
    front: marronFront,
    back: marronBack,
  },
  {
    id: 'andino',
    label: 'Azul Andino',
    hex: '#2f5f7a',
    front: '/Images/AzulAndino-Delantera.png',
    back: '/Images/AzulAndino-Trasera.png',
  },
  {
    id: 'crema',
    label: 'Crema',
    hex: '#d8c39c',
    front: '/Images/Crema-Delantera.jpg',
    back: '/Images/Crema-Trasera.png',
  },
  {
    id: 'melon',
    label: 'Melón',
    hex: '#e8935a',
    front: '/Images/Melon-Delantera.jpg',
    back: '/Images/Melon-Trasera.jpg',
  },
  {
    id: 'piedra',
    label: 'Piedra',
    hex: '#7a7368',
    front: '/Images/Piedra-Delantera.png',
    back: '/Images/Piedra-Trasera.png',
  },
  {
    id: 'verdecana',
    label: 'Verde Caña',
    hex: '#6b7a3f',
    front: '/Images/VerdeCaña-Delantera.png',
    back: '/Images/VerdeCaña-Trasera.png',
  },
];

export const SIDE_PHOTOS = { left: sideLeftSrc, right: sideRightSrc };
