import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import { LanguageProvider } from '../contexts/LanguageContext';

export default function PageChrome({ children, projectPage = false }: {
  children: ReactNode;
  projectPage?: boolean;
}) {
  return (
    <LanguageProvider>
      <div className="site-shell">
        <Header projectPage={projectPage} />
        {children}
        <Footer showArt={!projectPage} />
      </div>
    </LanguageProvider>
  );
}
