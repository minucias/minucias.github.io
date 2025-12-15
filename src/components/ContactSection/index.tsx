import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ContactSection.css'; // Assumindo que você criará este arquivo CSS depois

gsap.registerPlugin(ScrollTrigger);

const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animar Título Principal
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          y: 40,
          opacity: 0,
          duration: 1.5, // Duração maior para movimento mais suave
          ease: "power2.out", // Easing mais suave
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 65%",
            scrub: 1.8 // Scrub mais suave
          }
        });
      }

      // Animar elementos de conteúdo com stagger suave
      if (contentRef.current) {
        const contentElements = contentRef.current.querySelectorAll('p, a');
        gsap.from(contentElements, {
          y: 30,
          opacity: 0,
          stagger: 0.2, // Stagger para efeito em cascata
          duration: 1.8, // Duração maior para movimento mais suave
          ease: "power2.out", // Easing mais suave
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
            end: "top 60%",
            scrub: 1.8 // Scrub mais suave
          }
        });
      }
    }, sectionRef);

    return () => {
      ctx.revert(); // Limpeza das animações GSAP
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section className="contact-section" ref={sectionRef} id="contato">
      <div className="contact-container">
        <h1 className="contact-title" ref={titleRef}>
          Contato
        </h1>

        <div className="contact-content" ref={contentRef}>
          <p>
            Entre em contato para mais informações sobre o projeto, aquisição de obras ou colaborações.
          </p>
          {/* Formulário de contato ou detalhes aqui */}
          <p>
            Email: <a href="mailto:contato@projetominucias.com">contato@projetominucias.com</a>
          </p>
          <p>
            Telefone: (XX) XXXX-XXXX
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
