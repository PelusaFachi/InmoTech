import CardGrid from '../components/CardGrid';
import { User } from 'lucide-react';
import { PERSONAS_INICIALES } from '../data/personas';

export default function Personas() {
  return (
    <section className="personas-page">
      <header className="personas-header">
        <h1>Personas <User></User></h1>
      </header>

      <CardGrid
        items={PERSONAS_INICIALES}
        getLink={(persona) => `/personas/${persona.id}`}
        renderItem={(persona) => (
          <div className="persona-card">
            <h3 className="persona-card__nombre">
              {persona.nombre} {persona.apellido}
            </h3>
            <p>{persona.telefono}</p>
            <p className="persona-card__mail">{persona.mail}</p>
          </div>
        )}
      />
    </section>
  );
}