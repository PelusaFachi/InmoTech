import { PERSONAS_INICIALES } from "./personas";

export const UNIDADES_INICIALES = [
  { 
    id: 1, 
    direccion: "Av. Rivadavia 1234",
    disponibilidad: "Alquilada", 
    propietario: PERSONAS_INICIALES[2],
    tipo: "departamento", 
    edificio: "Edificio Rivadavia",
    piso: "3", 
    numero: "B", 
  },
  { 
    id: 2, 
    direccion: "Calle Belgrano 560", 
    disponibilidad: "Disponible", 
    propietario: PERSONAS_INICIALES[1],
    tipo: "Departamento", 
    edificio: "Edificio Belgrano",
    piso: "1", 
    numero: "A"
  },
  { id: 3, 
    direccion: "San Martín 89", 
    disponibilidad: "Disponible", 
    propietario: PERSONAS_INICIALES[2], 
    tipo: "Casa",
  },
  { 
    id: 4,
    direccion: "Av. Rivadavia 1234", 
    disponibilidad: "Alquilada", 
    propietario: PERSONAS_INICIALES[2], 
    tipo: "Cochera",
    edificio: "Edificio Rivadavia",
    piso: "subsuelo 3", 
    numero: "52"
  }
];