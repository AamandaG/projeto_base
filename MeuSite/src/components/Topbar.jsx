import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../services/auth";
import "../styles/global.css";

export default function Topbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(getCurrentUser());

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    navigate("/login");
  };

  return (
    <header style={{ width: "100%", background: "rgba(255, 253, 249, 0.95)", borderBottom: "2px dashed var(--middle-purple)", padding: "10px 30px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(6px)", boxShadow: "0 4px 15px rgba(58, 52, 91, 0.08)" }}>
      {/* LOGO PIPO NO CANTO SUPERIOR ESQUERDO */}
      <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
        <img
          src="/pipo-logo.png"
          alt="Pipo Logo"
          style={{ height: "55px", objectFit: "contain", filter: "drop-shadow(0 2px 5px rgba(58, 52, 91, 0.15))" }}
        />
        <div>
          <span style={{ fontFamily: "Playfair Display", fontSize: "1.2rem", fontWeight: "bold", color: "var(--jacarta)", display: "block", lineHeight: "1" }}>
            PipobookPipo
          </span>
          <span style={{ fontFamily: "Fredoka, sans-serif", fontSize: "0.72rem", color: "var(--middle-purple)", fontWeight: "500" }}>
            Diário & Livro de Memórias
          </span>
        </div>
      </Link>

      {/* LINKS DE NAVEGAÇÃO */}
      <nav style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Link to="/feed" style={{ color: "var(--jacarta)", textDecoration: "none", fontWeight: "600", fontSize: "0.95rem", display: "flex", alignItems: "center", gap: "4px" }}>
          📜 Explore (Feed de Histórias)
        </Link>

        <Link to="/stories" style={{ color: "var(--jacarta)", textDecoration: "none", fontWeight: "600", fontSize: "0.95rem", display: "flex", alignItems: "center", gap: "4px" }}>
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

      {/* PERFIL / LOGIN */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {user ? (
          <div style={{ display: "flex", alignItems: "center", gap: "10px", background: "#FFF0F6", padding: "6px 12px", borderRadius: "20px", border: "1.5px solid var(--middle-purple)" }}>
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
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.9rem", color: "#C84B68", marginLeft: "4px" }}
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
    </header>
  );
}
