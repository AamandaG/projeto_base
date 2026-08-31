import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../services/auth";
import "../styles/global.css";

export default function Topbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(getCurrentUser());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setUser(getCurrentUser());
  }, [location.pathname]);

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setMobileMenuOpen(false);
    navigate("/login");
  };

  return (
    <header className="topbar-header">
      {/* LOGO PIPO NO CANTO SUPERIOR ESQUERDO */}
      <Link to="/" className="topbar-logo" onClick={() => setMobileMenuOpen(false)}>
        <img
          src="/pipo-logo.png"
          alt="Pipo Logo"
          className="topbar-logo-img"
        />
        <div className="topbar-logo-text">
          <span className="topbar-brand-title">
            PipobookPipo
          </span>
          <span className="topbar-brand-subtitle">
            Diário & Livro de Memórias
          </span>
        </div>
      </Link>

      {/* LINKS DE NAVEGAÇÃO DESKTOP */}
      <nav className="topbar-nav-desktop">
        <Link to="/feed" className="topbar-nav-link">
          📜 Explore (Feed)
        </Link>

        <Link to="/stories" className="topbar-nav-link">
          📚 Livros
        </Link>

        {user && user.role === "writer" && (
          <Link to="/create" className="btn-primary" style={{ fontSize: "0.85rem", padding: "7px 14px" }}>
            ✏️ Criar História
          </Link>
        )}

        {user && user.role === "reader" && (
          <Link to="/become-writer" className="btn-secondary" style={{ fontSize: "0.85rem", padding: "7px 14px", background: "var(--middle-purple)" }}>
            ✨ Quero ser Escritor!
          </Link>
        )}
      </nav>

      {/* PERFIL / LOGIN DESKTOP */}
      <div className="topbar-user-desktop">
        {user ? (
          <div className="topbar-user-badge">
            <span style={{ fontSize: "1.2rem" }}>
              {user.role === "writer" ? "✍️" : "📖"}
            </span>
            <div style={{ lineHeight: "1.2" }}>
              <span style={{ display: "block", fontWeight: "bold", fontSize: "0.88rem", color: "var(--jacarta)" }}>
                {user.name}
              </span>
              <span style={{ fontSize: "0.72rem", color: "var(--old-lavender)", textTransform: "capitalize" }}>
                {user.role === "writer" ? "Escritor(a)" : "Leitor(a)"}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="topbar-logout-btn"
              title="Sair da Conta"
            >
              🚪
            </button>
          </div>
        ) : (
          <Link to="/login" className="btn-primary" style={{ fontSize: "0.85rem", padding: "8px 16px" }}>
            🔑 Entrar / Cadastrar
          </Link>
        )}
      </div>

      {/* BOTÃO HAMBURGUER MOBILE */}
      <button
        className="topbar-hamburger-btn"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Abrir menu"
      >
        {mobileMenuOpen ? "✖" : "☰"}
      </button>

      {/* MENU MOBILE EXPANSÍVEL / DRAWER */}
      {mobileMenuOpen && (
        <div className="topbar-mobile-menu">
          <Link to="/" className="topbar-mobile-link" onClick={() => setMobileMenuOpen(false)}>
            🏠 Início
          </Link>
          <Link to="/feed" className="topbar-mobile-link" onClick={() => setMobileMenuOpen(false)}>
            📜 Explore (Feed de Livros)
          </Link>
          <Link to="/stories" className="topbar-mobile-link" onClick={() => setMobileMenuOpen(false)}>
            📚 Estante de Histórias
          </Link>

          {user && user.role === "writer" && (
            <Link to="/create" className="topbar-mobile-link highlight-writer" onClick={() => setMobileMenuOpen(false)}>
              ✏️ Criar Nova História ou Capítulo
            </Link>
          )}

          {user && user.role === "reader" && (
            <Link to="/become-writer" className="topbar-mobile-link highlight-reader" onClick={() => setMobileMenuOpen(false)}>
              ✨ Tornar-se Escritor (Publicar Livros)
            </Link>
          )}

          <div className="topbar-mobile-user-section">
            {user ? (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "1.4rem" }}>{user.role === "writer" ? "✍️" : "📖"}</span>
                  <div>
                    <strong style={{ display: "block", color: "var(--jacarta)", fontSize: "0.95rem" }}>{user.name}</strong>
                    <span style={{ fontSize: "0.78rem", color: "var(--old-lavender)" }}>
                      {user.role === "writer" ? "Escritor(a)" : "Leitor(a)"}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="btn-danger"
                  style={{ fontSize: "0.8rem", padding: "6px 12px" }}
                >
                  🚪 Sair
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary" style={{ width: "100%", textAlign: "center", justifyContent: "center" }} onClick={() => setMobileMenuOpen(false)}>
                🔑 Entrar ou Cadastrar
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
