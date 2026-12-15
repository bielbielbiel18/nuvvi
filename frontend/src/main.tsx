import { lazy, Suspense, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from "react-router-dom";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-500.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "./styles/main.css";
import { Header, Footer } from "./components/Layout";
import Landing from "./pages/Landing";
const Onboarding = lazy(() => import("./features/onboarding/Onboarding"));
const Complete = lazy(() => import("./pages/Complete"));
const Legal = lazy(() => import("./pages/Legal"));
const Mascot = import.meta.env.DEV
  ? lazy(() => import("./pages/Mascot"))
  : null;
function App() {
  const location = useLocation();
  useEffect(() => {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "robots";
      document.head.append(meta);
    }
    meta.content = ["/comecar", "/pronto"].includes(location.pathname)
      ? "noindex, nofollow"
      : "index, follow";
    document.title =
      location.pathname === "/"
        ? "Nuvvi — Nutrição, Vida e Vitalidade"
        : "Nuvvi — Sua rotina, seu ritmo";
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <>
      <a className="skip-link" href="#main">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="main">
        <Suspense
          fallback={
            <p className="shell loading route-loader" role="status">
              Preparando sua experiência…
            </p>
          }
        >
          <Routes>
            {Mascot && <Route path="/dev/mascot" element={<Mascot />} />}
            <Route path="/" element={<Landing />} />
            <Route path="/comecar" element={<Onboarding />} />
            <Route path="/pronto" element={<Complete />} />
            {["/privacidade", "/termos", "/contato"].map((path) => (
              <Route key={path} path={path} element={<Legal />} />
            ))}
            <Route
              path="*"
              element={
                <div className="legal shell">
                  <h1>Essa página não foi encontrada.</h1>
                  <Link className="button" to="/">
                    Voltar ao início
                  </Link>
                </div>
              }
            />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
