import { Outlet } from "react-router-dom";
import { Header } from './Header';
import { Footer } from './Footer';
import { ThemeProvider } from '../context/ThemeContext';
import AskLegalAI from './AskLegalAI';

export function Root() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />

        <main className="flex-1">
          <Outlet />
        </main>

        <Footer />

        <AskLegalAI />
      </div>
    </ThemeProvider>
  );
}