
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ReactMarkdown from 'react-markdown';
import './ArtistSection.css';

gsap.registerPlugin(ScrollTrigger);

interface ArtistSectionProps {
  title: string;
  content: string; // Main bio content from markdown
}

// Placeholder data (ideally this would come from props or content file)
// const artistQuote = {
//   text: "A arte está nos detalhes que muitas vezes ignoramos. Meu trabalho busca revelar a beleza oculta no ordinário.",
//   cite: "Gustavo Machado"
// };

// const exhibitions = [
//   { year: "2024", title: "Exposição Individual 'Minúcias'", location: "Galeria XYZ, São Paulo" },
//   { year: "2023", title: "Coletiva 'Texturas Urbanas'", location: "Centro Cultural ABC, Rio de Janeiro" },
//   { year: "2022", title: "Projeto 'C-idade'", location: "Museu de Arte Contemporânea, Belo Horizonte" }
// ];


const ArtistSection: React.FC<ArtistSectionProps> = ({ title, content }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentWrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null); // Ref for quote animation
  const exhibitionsRef = useRef<HTMLDivElement>(null); // Ref for exhibitions animation

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate Title
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          opacity: 0, y: 40, duration: 1.8, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', end: 'top 65%', scrub: 2 }
        });
      }
      // Animate Image
      if (imageRef.current) {
        gsap.from(imageRef.current, {
          opacity: 0, x: -40, duration: 2.2, ease: 'power1.out',
          scrollTrigger: { trigger: imageRef.current, start: 'top 85%', end: 'top 60%', scrub: 2 }
        });
      }
      // Animate Bio Content (Markdown)
      if (contentWrapperRef.current) {
        gsap.from(contentWrapperRef.current, {
          opacity: 0, x: 30, duration: 2, ease: 'power1.out',
          scrollTrigger: { trigger: contentWrapperRef.current, start: 'top 80%', end: 'center 70%', scrub: 2 }
        });
      }
      // Animate Quote
      if (quoteRef.current) {
         gsap.from(quoteRef.current, {
           opacity: 0, y: 30, duration: 1.5, ease: 'power1.out',
           scrollTrigger: { trigger: quoteRef.current, start: 'top 90%', end: 'bottom 80%', scrub: 1.5 }
         });
      }
      // Animate Exhibitions
      if (exhibitionsRef.current) {
         gsap.from(exhibitionsRef.current, {
           opacity: 0, y: 30, duration: 1.5, ease: 'power1.out',
           scrollTrigger: { trigger: exhibitionsRef.current, start: 'top 90%', end: 'bottom 80%', scrub: 1.5 }
         });
      }

    }, sectionRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section className="artist-section" ref={sectionRef} id="o-artista">
      <div className="artist-container">
        <h1 className="artist-title" ref={titleRef}>
          {title} {/* Title already uppercase from content file */}
        </h1>

        <div className="artist-content">
          <div className="artist-image" ref={imageRef}>
            <div className="image-frame">
              {/* Updated image path and alt text */}
              <img src="/images/artista.jpg" alt="Retrato do Artista Gustavo Machado" />
            </div>
            <div className="artist-name">
              {/* Updated Name (ensure uppercase) */}
              <h2>GUSTAVO MACHADO</h2>
              {/* Updated Role */}
              <p className="artist-title-role">Compositor, Escritor e Artista Gráfico</p>
            </div>
          </div>

          <div className="artist-bio">
            {/* Render the main bio content using ReactMarkdown */}
            <div ref={contentWrapperRef}>
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>            {/* Updated Quote Section with Poem */}
            <div className="artist-quote poem" ref={quoteRef}>
              <blockquote>
                <p>
                  Sou matéria<br />
                  do instante:<br />
                  partículas em evolução.
                </p>
                <p>
                  Pr'a progressão<br />
                  do estado sólido:<br />
                  um dia serei ar.
                </p>
                <p>
                  Amontoado de mim mesmo.<br />
                  Em tecidos emaranhados<br />
                  sou carne, alma, espírito<br />
                  nesse complexo de vida arranjada.
                </p>
                <p>
                  Por alguém...<br />
                  Sabe-se lá quem...
                </p>
                <p>
                  Sabe-se lá...
                </p>
              </blockquote>
            </div>           {/* Restored Exhibitions Section */}
            <div ref={exhibitionsRef}>

              <h3>EXPOSIÇÕES E PROJETOS</h3>
              <ul className="exhibitions-list">
                <li>
                  <span className="exhibition-year">2025</span>
                  <div className="exhibition-details">
                    <strong>Exposição Minúcias</strong>
                    <span>Centro Cultural, Pouso Alegre/MG</span>
                  </div>
                </li>
                <li>
                  <span className="exhibition-year">2016</span>
                  <div className="exhibition-details">
                    <strong>Alimentóxicos</strong>
                    <span>Galeria Virtual, Instagram</span>
                  </div>
                </li>
                <li>
                  <span className="exhibition-year">2016</span>
                  <div className="exhibition-details">
                    <strong>C-idade</strong>
                    <span>Galeria Virtual, Instagram</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArtistSection;

