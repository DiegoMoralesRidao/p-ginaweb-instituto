import styles from './aside.module.scss';
import { AsideSection } from './asideSection';

const asideSections = [
  {
    title: 'Anuncios',
    items: [
      { href: '#anuncio1', text: 'Matrículas Abiertas 2024-2025' },
      { href: '#anuncio2', text: 'Concurso de Ciencias' },
      { href: '#anuncio3', text: 'Día de Puertas Abiertas' },
    ],
  },
  {
    title: 'Próximos Eventos',
    items: [
      { href: '#evento1', text: '20 Mar: Feria Universitaria' },
      { href: '#evento2', text: '15 Abr: Concierto de Primavera' },
      { href: '#evento3', text: '01 May: Celebración del Día del Trabajo' },
    ],
  },
  {
    title: 'Recursos Rápidos',
    items: [
      { href: '#calendario', text: 'Calendario Académico' },
      { href: '#biblioteca', text: 'Biblioteca Virtual' },
      { href: '#plataforma', text: 'Plataforma Educativa' },
    ],
  },
];

export const Aside = () => {
  return (
    <aside className={styles.aside}>
      {asideSections.map((section) => (
        <AsideSection
          key={section.title}
          title={section.title}
          items={section.items}
        />
      ))}
    </aside>
  );
};
