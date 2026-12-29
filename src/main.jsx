import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const mediaUrl = (name) => `${import.meta.env.BASE_URL}media/${name}`;

const initialValues = { name: '', email: '', phone: '' };
const fields = [
  { key: 'name', label: 'Nombre completo', placeholder: 'Ej. María González', type: 'text', autocomplete: 'name' },
  { key: 'email', label: 'Correo electrónico', placeholder: 'tu@correo.com', type: 'email', autocomplete: 'email' },
  { key: 'phone', label: 'Teléfono', placeholder: '+56 9 1234 5678', type: 'tel', autocomplete: 'tel' },
];
function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Ingresa tu nombre completo.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Ingresa un correo electrónico válido.';
  const digits = values.phone.replace(/\D/g, '');
  if (!/^\+?[\d\s().-]+$/.test(values.phone.trim()) || digits.length < 8 || digits.length > 15) errors.phone = 'Ingresa un teléfono válido (8 a 15 dígitos).';
  return errors;
}
function LeadForm() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const errors = validate(values);
  function handleSubmit(event) {
    event.preventDefault();
    setTouched({ name: true, email: true, phone: true });
    if (Object.keys(errors).length) {
      document.getElementById(`field-${Object.keys(errors)[0]}`)?.focus();
      return;
    }
    // Frontend de demostración. En la próxima fase, enviar a la API mediante HTTPS.
    window.location.assign(new URL('oferta.html', window.location.href));
  }
  return <section className="lead" aria-labelledby="lead-heading" id="inscripcion">
    <div className="lead-heading title-effect">
      <h2 id="lead-heading">Comienza tu aprendizaje</h2>
      <p>Completa tus datos para acceder al curso.</p>
    </div>
    <form onSubmit={handleSubmit} noValidate>
      {fields.map(field => <div className="form-field" key={field.key}>
        <label htmlFor={`field-${field.key}`}>{field.label}</label>
        <input id={`field-${field.key}`} name={field.key} type={field.type} autoComplete={field.autocomplete} placeholder={field.placeholder} value={values[field.key]} maxLength={field.key === 'phone' ? 25 : 150} required aria-invalid={Boolean(touched[field.key] && errors[field.key])} aria-describedby={touched[field.key] && errors[field.key] ? `error-${field.key}` : undefined} onBlur={() => setTouched(previous => ({ ...previous, [field.key]: true }))} onChange={event => setValues(previous => ({ ...previous, [field.key]: event.target.value }))} />
        {touched[field.key] && errors[field.key] && <p className="error" id={`error-${field.key}`}>{errors[field.key]}</p>}
      </div>)}
      <button type="submit" className="cta">Acceder al curso <span aria-hidden="true">→</span></button>
      <p className="lifetime-access">Acceso para siempre</p>
    </form>
  </section>;
}
function SiteFooter() {
  const termsDialog = useRef(null);
  function openTerms() { termsDialog.current?.showModal(); }
  function closeTerms() { termsDialog.current?.close(); }
  return <>
    <footer>
      Aima Studio · Fabricación de letreros <span className="footer-credit">· Sitio web diseñado por <a href="https://fusionia.cl/" target="_blank" rel="noopener noreferrer">Fusionia.cl</a> <span className="footer-separator" aria-hidden="true">·</span> <span className="footer-actions"><button type="button" className="terms-link" onClick={openTerms} aria-haspopup="dialog">Términos y condiciones</button> <a className="footer-instagram" href="https://www.instagram.com/its.dany.medina/reels/" target="_blank" rel="noopener noreferrer" aria-label="Sígueme en Instagram"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg><span>Sígueme</span></a></span></span>
    </footer>
    <dialog ref={termsDialog} className="terms-dialog" aria-labelledby="terms-title" onClick={(event) => { if (event.target === event.currentTarget) closeTerms(); }}>
      <div className="terms-content">
        <h2 id="terms-title">Términos y condiciones</h2>
        <p>Contenido pendiente de revisión y aprobación.</p>
        <button type="button" className="cta terms-close" onClick={closeTerms} autoFocus>Cerrar</button>
      </div>
    </dialog>
  </>;
}
function App() {
  const [videoError, setVideoError] = useState(false);
  return <>
    <header className="brand"><a href="#inicio" aria-label="Aima Studio, inicio"><img src={mediaUrl('logo.png')} alt="Aima Studio" width="900" height="900" /></a></header>
    <main id="inicio">
      <section className="hero" aria-labelledby="course-title">
        <p className="course-label"><span className="dot" /> Curso online</p>
        <h1 id="course-title" className="title-effect"><span>Fabricación de</span><span>letreros</span></h1>
        <p className="subtitle">Aprende a fabricar letreros volumétricos y descubre <strong className="subtitle-highlight">cómo transformar esta habilidad en un negocio.</strong></p>
      </section>
      <div className="conversion-layout">
        <div className="video-stage">
          <span className="video-discount">48% OFF</span>
          <video controls playsInline preload="metadata" poster={mediaUrl('poster.jpg')} onError={() => setVideoError(true)} aria-label="Video de presentación del curso">
            <source src={mediaUrl('presentacion.mp4')} type="video/mp4" />
            Tu navegador no admite la reproducción de este video.
          </video>
          {videoError && <p className="video-error">No se pudo reproducir el video directamente. <a href={mediaUrl('presentacion.mp4')} download>Descargar el video.</a></p>}
        </div>
        <LeadForm />
      </div>
      <section className="launch-offer" aria-labelledby="offer-title">
        <div className="title-effect offer-title">
          <p className="offer-original"><del>$150 USD</del></p>
          <h2 id="offer-title"><span className="offer-now">Ahora</span> <span className="offer-amount">$80 <span className="offer-currency">USD</span></span></h2>
          <p className="offer-launch">Precio de lanzamiento</p>
        </div>
        <p className="offer-local">Puedes pagar en tu moneda local</p>
      </section>
      <section className="example" aria-labelledby="example-heading">
        <img className="example-image" src={mediaUrl('letreros.png')} alt="Ejemplo ilustrativo de fabricación de un letrero volumétrico metálico con iluminación LED en un taller" loading="lazy" />
        <div className="example-copy"><h2 id="example-heading">Del taller a tu propio negocio.</h2><p>Conoce el mundo de los letreros volumétricos, desde su fabricación hasta las oportunidades comerciales que ofrece esta especialidad.</p><a href="#inscripcion" className="text-link">Quiero acceder al curso <span aria-hidden="true">→</span></a></div>
      </section>
      <section className="faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Preguntas frecuentes</h2>
        <div className="faq-list">
          <details className="faq-item">
            <summary>¿Puedo comprar el curso desde cualquier parte del mundo? <span className="faq-icon" aria-hidden="true" /></summary>
            <div className="faq-answer">
              <p>¡Por supuesto! El curso está alojado en una plataforma online que permite realizar la compra y acceder al contenido desde cualquier lugar del mundo, siempre que tengas conexión a internet y un medio de pago compatible.</p>
            </div>
          </details>
          <details className="faq-item">
            <summary>¿Necesito tener una CNC Router o láser CO2 para comenzar? <span className="faq-icon" aria-hidden="true" /></summary>
            <div className="faq-answer">
              <p>No. Tener maquinaria propia no es un requisito para comenzar. Actualmente existen muchas empresas que ofrecen servicios de corte y fabricación de piezas.</p>
              <p>Mi recomendación es comenzar aprendiendo, desarrollar tus primeros proyectos y, a medida que crezcas, invertir en tu propia maquinaria. No necesitas tener todo desde el primer día.</p>
            </div>
          </details>
          <details className="faq-item">
            <summary>¿Necesito experiencia previa? <span className="faq-icon" aria-hidden="true" /></summary>
            <div className="faq-answer">
              <p>No necesitas experiencia. El curso está pensado tanto para principiantes como para personas que ya trabajan en el rubro. Te mostraré los materiales, herramientas, técnicas de fabricación, consejos y procesos que utilizamos para desarrollar nuestros proyectos.</p>
            </div>
          </details>
          <details className="faq-item">
            <summary>¿Cuánto tiempo tendré acceso al curso? <span className="faq-icon" aria-hidden="true" /></summary>
            <div className="faq-answer">
              <p>Tendrás acceso de por vida al contenido adquirido, por lo que podrás revisar las clases y avanzar a tu propio ritmo.</p>
            </div>
          </details>
          <details className="faq-item">
            <summary>¿Las clases son en vivo? <span className="faq-icon" aria-hidden="true" /></summary>
            <div className="faq-answer">
              <p>No. Es un curso 100% online y pregrabado. Puedes comenzar cuando quieras, avanzar a tu ritmo y repetir las clases cuantas veces necesites.</p>
            </div>
          </details>
          <details className="faq-item">
            <summary>¿Tendré acompañamiento si tengo dudas? <span className="faq-icon" aria-hidden="true" /></summary>
            <div className="faq-answer">
              <p>Sí. Al inscribirte tendrás un mes de asesoría directa conmigo y acceso a nuestra comunidad de WhatsApp, donde podrás compartir experiencias y aprender junto a otros integrantes del rubro.</p>
            </div>
          </details>
        </div>
      </section>
      <div className="final-cta">
        <a className="cta" href="#inscripcion">Acceder al curso con precio de oferta YA! <span aria-hidden="true">→</span></a>
      </div>
      <section className="instagram-videos" aria-label="Videos de Instagram">
        {['DepbhTnpHcs', 'DYkJ9KzpvdT'].map((postId, index) => (
          <div className="instagram-video" key={postId}>
            <iframe
              src={`https://www.instagram.com/p/${postId}/embed/`}
              title={`Video de Instagram ${index + 1}`}
              loading="lazy"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
            <a href={`https://www.instagram.com/p/${postId}/`} target="_blank" rel="noopener noreferrer">Ver en Instagram</a>
          </div>
        ))}
      </section>
      <section className="example project-example" aria-labelledby="project-heading">
        <img className="example-image" src={mediaUrl('proximo-proyecto.jpg')} alt="Fabricante de letreros junto a letras volumétricas iluminadas en el taller de Aima Studio" loading="lazy" />
        <div className="example-copy">
          <h2 id="project-heading">Tu próximo proyecto puede comenzar aquí.</h2>
          <p>No importa si estás comenzando desde cero o si ya tienes una empresa publicitaria. Aprender nuevas técnicas y ampliar tus conocimientos puede abrirte nuevas oportunidades.</p>
          <a href="#inscripcion" className="text-link">Da el siguiente paso y comienza a fabricar tus propios letreros. <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <section className="founder" aria-labelledby="founder-heading">
        <h2 id="founder-heading" className="title-effect founder-title">
          <span>Soy DANIEL MEDINA</span>
          <span className="founder-detail">Diseñador de profesión,</span>
          <span className="founder-detail">CEO y fundador de AIMASTUDIO</span>
        </h2>
      </section>
    </main>
    <SiteFooter />
  </>;
}
const enrollmentBenefits = [
  {
    "title": "Aprendizaje práctico",
    "description": "Aprende a preparar, fabricar, ensamblar e iluminar diferentes tipos de letreros."
  },
  {
    "title": "Acceso de por vida",
    "description": "Podrás ingresar al contenido cuando quieras y volver a revisar las clases todas las veces que necesites."
  },
  {
    "title": "Una inversión con potencial de recuperación rápida",
    "description": "Dependiendo de tus costos y de los proyectos que consigas, podrías recuperar el valor del curso con solo uno o dos trabajos."
  },
  {
    "title": "Acceso a una comunidad de más de 150 personas",
    "description": "Ingresa a nuestro grupo de WhatsApp del rubro publicitario, comparte tus trabajos, intercambia experiencias y aprende junto a otros fabricantes."
  },
  {
    "title": "Asesoría directa durante un mes",
    "description": "Tendrás un mes para realizar consultas y aclarar tus dudas directamente conmigo."
  }
];
const courseModules = [
  {
    "title": "MÓDULO 1. Introducción y fundamentos",
    "description": "Conoce las herramientas, materiales, adhesivos, cortadores, elementos de protección personal, iluminación LED y fuentes de poder que utilizamos en la fabricación.",
    "alt": "Herramientas e iluminación LED para letreros",
    "image": "https://images.openai.com/static-rsc-4/XHfamrdjstHoKayyPpfw6GYdkN7Zigl8R9n2B8Np_1wi39TIrAmC1BjaHgsktgNmnkDXQrs-zMpZbCxatNUKcLL6Abpei5DLINf10ho_YwHjqXeGArQ7BU93srZuU0IEtTcvyD8_ugI4P7IVwutCJJw5IocbcnIY359mic9drzk?purpose=inline"
  },
  {
    "title": "MÓDULO 2. Preparación de archivos",
    "description": "Aprende cómo preparar, organizar y adaptar los archivos digitales para llevar tus diseños a la fabricación.",
    "alt": "Preparación y diseño digital de un letrero",
    "image": "https://images.openai.com/static-rsc-4/2-D5QD2NAtrxUHoX8pwMTCMwZEffRoBBSu64IlNJ6Y5gSJ1vrGmq5iCnjZ6JhxVatph9h-xQoj7HqQ8bVgVmIeSO2vNaG2B0i7xVtUlZcQMomQrN9kRPcNmEZ8l3hV-jFKx0NkLHhDCCo8GLgoqEQD9oIsA9DRLpFahfnMOEdWM?purpose=inline"
  },
  {
    "title": "MÓDULO 3. Letras volumétricas de acrílico",
    "description": "Aprende el proceso de armado, fabricación e iluminación de letras volumétricas.",
    "alt": "Letras volumétricas iluminadas",
    "image": "https://images.openai.com/static-rsc-4/rJY28c2mTgfGZflHXimbOX2vJCoYrGiZU2MtLReIZ-W4Urpxjh1bWLaqdO6kNwnafgCydRG5-PkavoVz5GOha6ZR9O8-8BP7plQd7tzuTOoSGnBnUyoRLwhmaVAVv7Inni5khiFDoMkug6yHdUZJIekYgjEGsTSIEQEH2Hc3TrA?purpose=inline"
  },
  {
    "title": "MÓDULO 4. Caja de luz de acrílico",
    "description": "Aprende a fabricar, ensamblar e iluminar cajas de luz utilizando acrílico.",
    "alt": "Caja de luz de acrílico",
    "image": "https://images.openai.com/static-rsc-4/3R8OLQTgBRPDRoGkz5LxkUMulTvdlJydJxGA3TiFhomkp78IQhln6G3_yIzDcggHS5ZKaS-N5WR4toyBgAplVl2Pi-zyYp9d4IKNjPU2nAUK_f4uMnrMMlXR0-bBpyciXnx9hwGLcZ1ZtBz2eAHfri2jhe2VSPGNDJEeaZDBUPg?purpose=inline"
  },
  {
    "title": "MÓDULO 5. Caja de luz de aluminio compuesto",
    "description": "Conoce el proceso de fabricación, armado e iluminación de cajas de luz utilizando aluminio compuesto (ACM).",
    "alt": "Caja de luz publicitaria",
    "image": "https://images.openai.com/static-rsc-4/nm2lL84342g68W_AhtekCCMlI8HBF1f9U3Cx-4-H8o9fBsOWslm1NL31lj00M-aSPSnvZryDqk0bVA-uNivcbEvA6DnbELa0l6gGqkdSFliQ4GGV6ivRlWe1eHfVHlvNFQ4uXDLouuTf29IGw9iTXv9yW0kSJXPpqj6WBml0-ak?purpose=inline"
  },
  {
    "title": "MÓDULO 6. Neón LED de primera generación",
    "description": "Aprende técnicas de fabricación y armado de letreros con neón LED.",
    "alt": "Letrero de neón LED",
    "image": "https://images.openai.com/static-rsc-4/Rj7jaQcZpq9XTz8zjr1D_2WlaHmCJC0xVpcIQj1r2yi2oAyHYILe4uc4666EcIIqXvWs1CNo2JChDyXa59kwZcHYqZMvviYbdBybz18ceKEnAumrTwvnAnS-ejwknnWAkMD-6spGjKepd6BmiJLwsxB44xYHsDfycQsOi33ANWw?purpose=inline"
  }
];

function CourseModule({ module }) {
  const [imageAvailable, setImageAvailable] = useState(true);
  return <article className="course-module">
    {imageAvailable && <img src={module.image} alt={module.alt} loading="lazy" decoding="async" onError={() => setImageAvailable(false)} />}
    <div className="course-module-copy">
      <h3>{module.title}</h3>
      <p>{module.description}</p>
    </div>
  </article>;
}
function OfferPage() {
  return <>
    <header className="brand"><a href="./" aria-label="Aima Studio, inicio"><img src={mediaUrl('logo.png')} alt="Aima Studio" width="900" height="900" /></a></header>
    <main className="offer-page" aria-labelledby="second-offer-title">
      <section className="offer-intro">
        <div className="title-effect offer-photo">
          <div className="offer-cutout">
            <img src={mediaUrl('oferta-curso.png')} alt="Daniel Medina fabricando una letra volumétrica en su taller" width="560" height="733" />
          </div>
        </div>
        <p className="course-label offer-page-label"><span className="dot" /> Oferta de lanzamiento</p>
        <h1 id="second-offer-title">CURSO ONLINE DE<br />FABRICACIÓN DE LETREROS</h1>
        <p className="offer-page-subtitle"><strong>Aprende a fabricar, armar e iluminar tus propios letreros y comienza a desarrollar nuevas oportunidades de negocio.</strong></p>
        <a className="cta offer-buy" href="https://pay.hotmart.com/J108980714M?off=80j43lea&bid=1798481531863">Comprar aquí <span aria-hidden="true">→</span></a>
        <section className="limited-slots" aria-labelledby="limited-slots-heading">
          <h2 id="limited-slots-heading">Cupos limitados</h2>
          <div className="slots-label"><strong>25 de 30 cupos ocupados</strong><span>5 disponibles</span></div>
          <progress className="slots-progress" value={25} max={30} aria-label="Cupos ocupados: 25 de 30">25 de 30</progress>
        </section>
        <section className="launch-offer offer-checkout-price" aria-labelledby="checkout-price-title">
          <div className="title-effect offer-title">
            <p className="offer-original"><del>$150 USD</del></p>
            <h2 id="checkout-price-title"><span className="offer-now">Ahora</span> <span className="offer-amount">$80 <span className="offer-currency">USD</span></span></h2>
            <p className="offer-launch">Precio de lanzamiento</p>
          </div>
          <p className="offer-local">Puedes pagar en tu moneda local</p>
        </section>
      </section>
      <section className="offer-benefits" aria-labelledby="offer-benefits-heading">
        <h2 id="offer-benefits-heading" className="title-effect">¿Por qué elegir este curso?</h2>
        <div className="offer-benefits-copy">
          <p>En internet puedes encontrar cursos que se enfocan únicamente en la fabricación de letras volumétricas. Nosotros quisimos ir más allá.</p>
          <p>Creamos una formación mucho más completa, donde aprenderás a fabricar diferentes tipos de letreros publicitarios: letras volumétricas, cajas de luz de acrílico, cajas de luz de aluminio compuesto y neón LED.</p>
          <p>Además, aprenderás a preparar los archivos digitales, seleccionar materiales, utilizar herramientas y aplicar técnicas de armado e iluminación.</p>
          <p className="offer-benefits-goal"><strong>El objetivo es que no dependas de un solo producto, sino que tengas los conocimientos necesarios para ampliar tus posibilidades de fabricación y ofrecer más soluciones a tus clientes.</strong></p>
        </div>
        <a className="cta offer-buy offer-buy-secondary" href="https://pay.hotmart.com/J108980714M?off=80j43lea&bid=1798481531863">ACCEDER CON OFERTA DE LANZAMIENTO <span aria-hidden="true">→</span></a>
      </section>
      <section className="offer-benefits enrollment-benefits" aria-labelledby="enrollment-heading">
        <h2 id="enrollment-heading" className="title-effect">¿Qué obtendrás al inscribirte?</h2>
        <div className="offer-benefits-copy enrollment-list">
          {enrollmentBenefits.map(benefit => <article key={benefit.title} className="enrollment-benefit">
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </article>)}
        </div>
      </section>
      <section className="offer-benefits course-content" aria-labelledby="course-content-heading">
        <h2 id="course-content-heading" className="title-effect">Contenido del curso</h2>
        <p className="offer-benefits-copy course-content-intro"><strong>6 módulos diseñados para llevarte desde los fundamentos hasta la fabricación de diferentes tipos de letreros.</strong></p>
        <div className="course-module-list offer-benefits-copy">
          {courseModules.map(module => <CourseModule key={module.title} module={module} />)}
        </div>
        <a className="cta offer-buy" href="https://pay.hotmart.com/J108980714M?off=80j43lea&bid=1798481531863">Comprar aquí <span aria-hidden="true">→</span></a>
      </section>
    </main>
    <SiteFooter />
  </>;
}
const root = document.getElementById('root');
createRoot(root).render(root.dataset.page === 'oferta' ? <OfferPage /> : <App />);












