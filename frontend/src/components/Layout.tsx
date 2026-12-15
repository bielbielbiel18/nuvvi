import { useEffect, useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "./Icon";
export function Logo({ light = false }: { light?: boolean }) {
  const src = light
    ? "/the-icon/horizontal-dark.svg"
    : "/the-icon/horizontal-primary.svg";
  return (
    <span className="logo icon-lockup" role="img" aria-label="Nuvvi">
      <img src={src} alt="" className="lock-word" />
      <img src={src} alt="" className="lock-symbol" />
    </span>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [location.key]);
  return (
    <header className="header">
      <div className="shell nav">
        <Link to="/" aria-label="Nuvvi — início">
          <Logo />
        </Link>
        <button
          className="menu-toggle"
          ref={menu}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              menu.current?.focus();
            }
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
            if (e.key === "Escape") {
              setOpen(false);
              menu.current?.focus();
            }
          }}
        >
          <a href="/#como-funciona" onClick={() => setOpen(false)}>
            Como funciona
          </a>
          <a href="/#recursos" onClick={() => setOpen(false)}>
            Recursos
          </a>
          <a href="/#duvidas" onClick={() => setOpen(false)}>
            Dúvidas
          </a>
          <Link className="nav-account" to="/pronto">
            Meu perfil
          </Link>
          <Link className="button small" to="/comecar">
            Começar <Icon name="arrow" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="icon-footer">
      <div className="shell">
        <Link to="/">
          <Logo light />
        </Link>
        <span>Inteligência que nutre a vida.</span>
        <nav aria-label="Rodapé">
          <Link to="/termos">Termos de uso</Link>
          <Link to="/privacidade">Privacidade</Link>
        </nav>
      </div>
    </footer>
  );
}
