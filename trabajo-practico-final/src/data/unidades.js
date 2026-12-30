import { PERSONAS_INICIALES } from "./personas";

export const UNIDADES_INICIALES = [
  { 
    id: 1, 
    direccion: "Av. Rivadavia 1234",
    disponibilidad: "Alquilada", 
    propietario: PERSONAS_INICIALES[2],
    tipo: "Departamento", 
    edificio: "Edificio Rivadavia",
    piso: "3", 
    numero: "B",
    partida_municipal: "183838",
    clave_municipal: "91991" 
  },
  { 
    id: 2, 
    direccion: "Calle Belgrano 560", 
    disponibilidad: "Disponible", 
    propietario: PERSONAS_INICIALES[1],
    tipo: "Departamento", 
    edificio: "Edificio Belgrano",
    piso: "1", 
    numero: "A",
    partida_municipal: "134313",
    clave_municipal: "12393" 
  },
  { id: 3, 
    direccion: "San Martín 89", 
    disponibilidad: "Alquilada", 
    propietario: PERSONAS_INICIALES[2], 
    tipo: "Casa",
    partida_municipal: "198383",
    clave_municipal: "99301"
  },
  { 
    id: 4,
    direccion: "Av. Rivadavia 1234", 
    disponibilidad: "Alquilada", 
    propietario: PERSONAS_INICIALES[2], 
    tipo: "Cochera",
    edificio: "Edificio Rivadavia",
    piso: "subsuelo 3", 
    numero: "52",
    partida_municipal: "112303",
    clave_municipal: "98123"
  }
];