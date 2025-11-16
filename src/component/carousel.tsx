import { useState } from 'react'
import BootstrapCarousel from 'react-bootstrap/Carousel'
import 'bootstrap/dist/css/bootstrap.min.css'

interface Slide {
  id: number
  title: string
  description: string
  image: string
}

export const CarouselSection = () => {
  // Estado para controlar el índice del carrusel
  const [indice, setIndice] = useState<number>(0)

  // Función para cambiar la diapositiva
  const cambiar_diapositiva = (indice_seleccionado: number) => {
    setIndice(indice_seleccionado)
  }

  // Array con las imágenes del carrusel
  const diapositivas: Slide[] = [
    {
      id: 1,
      title: 'Educación Innovadora',
      description: 'Aprende con las mejores herramientas y metodologías',
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200&h=500&fit=crop'
    },
    {
      id: 2,
      title: 'Espacios Modernos',
      description: 'Instalaciones de última generación para tu aprendizaje',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=500&fit=crop'
    },
    {
      id: 3,
      title: 'Laboratorios Equipados',
      description: 'Tecnología avanzada para potenciar tu aprendizaje',
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=500&fit=crop'
    },
    {
      id: 4,
      title: 'Formación Profesional',
      description: 'Prepárate para tu futuro en el mundo laboral',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=500&fit=crop'
    }
  ]

  // Estilos del carrusel
  const estilos_carrusel = `
  .carousel-section {
    width: 100%;
    padding: 2rem 0;
    background: linear-gradient(135deg, #e8f5f0 0%, #d0ebe2 100%);
  }

  .carousel-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  .carousel-title {
    text-align: center;
    font-size: 2.5rem;
    color: #0d3a1c;
    margin-bottom: 2rem;
    font-weight: 700;
  }

  .carousel-wrapper {
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }

  .carousel-wrapper .carousel-item {
    height: 500px;
  }

  .carousel-wrapper .carousel-item img {
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 768px) {
    .carousel-section {
      padding: 1.5rem 0;
    }

    .carousel-wrapper .carousel-item {
      height: 300px;
    }

    .carousel-title {
      font-size: 1.8rem;
      margin-bottom: 1.5rem;
    }
  }

  @media (max-width: 480px) {
    .carousel-section {
      padding: 1rem 0;
    }

    .carousel-wrapper .carousel-item {
      height: 200px;
    }

    .carousel-title {
      font-size: 1.3rem;
      margin-bottom: 1rem;
    }

    .carousel-wrapper .carousel-item::after {
      background: rgba(0, 0, 0, 0.3);
    }
  }
`

  return (
    <section className="carousel-section">
      <style>{estilos_carrusel}</style>
      <div className="carousel-container">
        <h2 className="carousel-title">Galería de Imágenes</h2>

        <div className="carousel-wrapper">
          <BootstrapCarousel activeIndex={indice} onSelect={cambiar_diapositiva} interval={4000} pause="hover">
            {diapositivas.map((slide: Slide) => (
              <BootstrapCarousel.Item key={slide.id}>
                <img
                  className="d-block w-100"
                  src={slide.image}
                  alt={slide.title}
                />
                <BootstrapCarousel.Caption>
                  <h5>{slide.title}</h5>
                  <p>{slide.description}</p>
                </BootstrapCarousel.Caption>
              </BootstrapCarousel.Item>
            ))}
          </BootstrapCarousel>
        </div>
      </div>
    </section>
  )
}
