import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "./Icon";
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <img
      className="logo"
      src={"/brand/logo" + (light ? "-light" : "") + ".png"}
      alt="Nuvvi — início"
      width="150"
      height="50"
    />
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <header className="header">
      <div className="shell nav">
        <Link to="/" aria-label="Nuvvi — início">
          <Logo />
        </Link>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        >
          {open ? "Fechar" : "Menu"}
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav
          id="navigation"
          className={open ? "open" : ""}
          aria-label="Principal"
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        >
          <a href="/#como-funciona" onClick={() => setOpen(false)}>
            Como funciona
          </a>
          <a href="/#recursos" onClick={() => setOpen(false)}>
            Recursos
          </a>
          <Link to="/privacidade">Privacidade</Link>
          <Link className="nav-account" to="/pronto">
            Meu perfil
          </Link>
          <Link className="button small" to="/comecar">
            Criar meu perfil <Icon name="arrow" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/">
              <Logo light />
            </Link>
            <p>Inteligência que nutre a vida.</p>
            <span>Nutrição. Vida. Vitalidade.</span>
          </div>
          <nav aria-label="Explore a Nuvvi">
            <strong>Conheça a Nuvvi</strong>
            <a href="/#como-funciona">Como funciona</a>
            <a href="/#recursos">Recursos</a>
            <a href="/#personalizacao">Personalização</a>
          </nav>
          <nav aria-label="Sua experiência">
            <strong>Seu primeiro passo</strong>
            <Link to="/comecar">Criar meu perfil</Link>
            <Link to="/pronto">Acessar meu perfil</Link>
            <a href="/#demonstracao">Ver demonstração</a>
          </nav>
          <nav aria-label="Rodapé">
            <strong>Transparência</strong>
            <Link to="/privacidade">Privacidade</Link>
            <Link to="/termos">Termos</Link>
            <Link to="/contato">Contato</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Nuvvi · Demonstração</span>
          <span>
            <span className="live-dot" />
            Feita para respeitar o seu ritmo.
          </span>
        </div>
        <p className="footer-disclaimer">
          A Nuvvi não substitui profissionais de saúde. Demonstração com dados
          fictícios, sem diagnóstico, prescrição ou integrações externas ativas.
        </p>
      </div>
    </footer>
  );
}
