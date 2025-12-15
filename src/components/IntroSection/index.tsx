import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ReactMarkdown from 'react-markdown'; // Import ReactMarkdown
import './IntroSection.css';

gsap.registerPlugin(ScrollTrigger);

// Define interface for props
interface IntroSectionProps {
  title: string;
  content: string;
}

const IntroSection: React.FC<IntroSectionProps> = ({ title, content }) => {
  const introRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null); // Ref for title animation
  const textRef = useRef<HTMLDivElement>(null); // Ref for text animation (now a div for markdown)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null); // Ref for scroll indicator

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate Title
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          opacity: 0,
          y: 50,
          duration: 1.5,
          ease: 'power2.out',
          delay: 0.2
        });
      }

      // Animate Text Content (Markdown)
      if (textRef.current) {
        gsap.from(textRef.current, {
          opacity: 0,
          y: 40,
          duration: 1.8,
          ease: 'power2.out',
          delay: 0.6
        });
      }

      // Animate Scroll Indicator
      if (scrollIndicatorRef.current) {
        gsap.from(scrollIndicatorRef.current, {
          opacity: 0,
          y: 20,
          duration: 1.5,
          ease: 'power2.out',
          delay: 1.8
        });
      }

      // Animate fade out on scroll
      if (introRef.current) {
        gsap.to(introRef.current, {
          scrollTrigger: {
            trigger: introRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.8
          },
          opacity: 0,
        });
      }
    }, introRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section className="intro-section" ref={introRef} id="inicio">
      <div className="intro-content">
        {/* Use the title prop */}
        <h1 className="intro-title" ref={titleRef}>
          {title}
        </h1>

        {/* Use the content prop with ReactMarkdown */}
        <div className="intro-text" ref={textRef}>
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>

        <div className="scroll-indicator" ref={scrollIndicatorRef}>
          <span>Deslize para explorar</span>
          <div className="scroll-arrow"></div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;

