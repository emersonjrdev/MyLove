import Header from "../components/Header";
import Footer from "../components/Footer";

export default function MainLayout({ children, dark, onToggleTheme, music, days }) {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header dark={dark} onToggleTheme={onToggleTheme} music={music} />
      <main id="conteudo" tabIndex={-1} className="overflow-x-clip outline-none">
        {children}
      </main>
      <Footer days={days} />
    </>
  );
}
