import { useEffect } from 'react';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { MenuSection } from '../components/MenuSection';
import { MoreSection } from '../components/MoreSection';
import { repository } from '../data';
import { useContent } from '../data/useContent';
import { useConsent } from '../components/useConsent';

export function HomePage() {
  const { content, error, reload } = useContent();
  const consent = useConsent();

  useEffect(() => repository.subscribe(() => void reload()), [reload]);

  if (!content) {
    return <p role="status" className="p-8 text-center">{error ?? 'Wczytywanie…'}</p>;
  }

  return (
    <>
      <Header contact={content.contact} hours={content.hours} />
      <main>
        <Hero description={content.heroDescription} phone={content.contact.phone} />
        <MoreSection more={content.more} />
        <MenuSection menu={content.menu} />
        <ContactSection content={content} consent={consent} />
      </main>
      <Footer contact={content.contact} consent={consent} />
    </>
  );
}
