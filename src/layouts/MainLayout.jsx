import Header from "../components/Header";
import Footer from "../components/Footer";
import Snow from "../components/Snow";
import { natal } from "../data/natal";

export default function MainLayout({ children, dark, onToggleTheme, music, days }) {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      {natal && <div className="festao fixed inset-x-0 top-0 z-[55]" aria-hidden="true" />}
      {natal && <Snow />}
      <Header dark={dark} onToggleTheme={onToggleTheme} music={music} />
      <main id="conteudo" tabIndex={-1} className="overflow-x-clip outline-none">
        {children}
      </main>
      <Footer days={days} />
    </>
  );
}
