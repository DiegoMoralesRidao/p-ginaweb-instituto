import BsCard from 'react-bootstrap/Card'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import 'bootstrap/dist/css/bootstrap.min.css'

interface CardProps {
  title: string
  description: string
  icon?: string
  image?: string
  link?: string
  buttonText?: string
}

interface ContentProps {
  cards?: CardProps[]
}

export const Card = ({ title, description, icon, image, link, buttonText }: CardProps) => {
  return (
    <BsCard className="card-wrapper">
      {image && (
        <BsCard.Img variant="top" src={image} alt={title} />
      )}
      {icon && !image && (
        <div className="card-icon">
          {icon}
        </div>
      )}
      <BsCard.Body>
        <BsCard.Title>{title}</BsCard.Title>
        <BsCard.Text>{description}</BsCard.Text>
        {link && (
          <a href={link} className="btn btn-primary btn-sm">
            {buttonText || 'Leer más'}
          </a>
        )}
      </BsCard.Body>
    </BsCard>
  )
}

export const CardGrid = ({ cards }: ContentProps) => {
  // Array con las tarjetas predeterminadas de servicios
  const tarjetas_predeterminadas: CardProps[] = cards || [
    {
      title: 'Educación de Calidad',
      description: 'Ofrecemos programas académicos de excelencia con docentes certificados y metodología innovadora.',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=300&fit=crop',
      link: '#programas',
      buttonText: 'Conocer más'
    },
    {
      title: 'Instalaciones Modernas',
      description: 'Contamos con laboratorios equipados, salas de informática y espacios de aprendizaje colaborativo.',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
      link: '#instalaciones',
      buttonText: 'Ver instalaciones'
    },
    {
      title: 'Actividades Extraescolares',
      description: 'Deportes, música, artes, tecnología y mucho más para el desarrollo integral de nuestros estudiantes.',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop',
      link: '#actividades',
      buttonText: 'Explorar'
    },
    {
      title: 'Orientación Profesional',
      description: 'Asesoramiento personalizado para guiar a nuestros estudiantes hacia su futuro profesional.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      link: '#orientacion',
      buttonText: 'Más información'
    }
  ]

  // Estilos del contenido
  const estilos_contenido = `
  .content {
    background: linear-gradient(135deg, #e8f5f0 0%, #d0ebe2 100%);
    padding: 4rem 0;
    width: 100%;
  }

  .section-header {
    text-align: center;
    margin-bottom: 3rem;
  }

  .section-title {
    font-size: 2.5rem;
    color: #0d3a1c;
    margin: 0 0 1rem 0;
    font-weight: 700;
  }

  .section-subtitle {
    font-size: 1.1rem;
    color: #2d6b48;
    margin: 0 auto;
    max-width: 600px;
  }

  .card-wrapper {
    margin-bottom: 2rem;
    height: 100%;
  }

  .card-wrapper .card {
    border: none;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    height: 100%;
    overflow: hidden;
  }

  .card-wrapper .card img {
    height: 200px;
    object-fit: cover;
  }

  .card-wrapper .card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 30px rgba(102, 126, 234, 0.3);
  }

  .card-wrapper .card-body {
    padding: 1.5rem;
  }

  .card-wrapper .card-title {
    font-size: 1.3rem;
    color: #0d3a1c;
    font-weight: 700;
  }

  .card-wrapper .card-text {
    color: #555;
    font-size: 0.95rem;
    line-height: 1.6;
  }

  .card-icon {
    font-size: 3rem;
    text-align: center;
    margin-bottom: 1rem;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #1e5f3a 0%, #0d3a1c 100%);
    border-radius: 8px;
    color: white;
  }

  .btn-primary {
    background: linear-gradient(135deg, #1e5f3a 0%, #0d3a1c 100%) !important;
    border: none !important;
    font-weight: 600;
    transition: all 0.3s ease;
  }

  .btn-primary:hover {
    transform: translateX(4px);
    box-shadow: 0 4px 12px rgba(30, 95, 58, 0.4) !important;
  }

  @media (max-width: 768px) {
    .content {
      padding: 2rem 0;
    }

    .section-title {
      font-size: 2rem;
    }

    .section-subtitle {
      font-size: 0.95rem;
    }

    .card-wrapper .card img {
      height: 150px;
    }
  }

  @media (max-width: 480px) {
    .content {
      padding: 1.5rem 0;
    }

    .section-title {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
    }

    .section-subtitle {
      font-size: 0.85rem;
    }

    .card-wrapper .card img {
      height: 120px;
    }

    .card-wrapper .card-body {
      padding: 1rem;
    }

    .btn-primary {
      font-size: 0.85rem !important;
      padding: 0.3rem 0.6rem !important;
    }
  }
`

  return (
    <section className="content">
      <style>{estilos_contenido}</style>
      <Container>
        <div className="section-header">
          <h2 className="section-title">Nuestros Servicios</h2>
          <p className="section-subtitle">
            Descubre todo lo que ofrecemos para tu formación integral
          </p>
        </div>
        
        <Row xs={1} md={2} lg={4} className="g-4">
          {tarjetas_predeterminadas.map((card: CardProps, index: number) => (
            <Col key={index}>
              <Card {...card} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export const Content = ({ cards }: ContentProps) => {
  return <CardGrid cards={cards} />
}
