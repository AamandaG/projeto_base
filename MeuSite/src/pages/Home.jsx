import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import BookFrame from "../components/BookFrame.jsx";
import Topbar from "../components/Topbar.jsx";
import { getCurrentUser } from "../services/auth.js";

import bambi from "../../public/bambi1.png";
import lacinho from "../../public/lacinho.png";
import "../styles/frame.css";
import "../styles/global.css";
import "../styles/home.css";

export default function Home() {
  const [user, setUser] = useState(getCurrentUser());

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  return (
    <div className="home-wrapper" style={{ minHeight: "100vh", background: "var(--queen-pink)", backgroundImage: "repeating-linear-gradient(45deg, var(--queen-pink) 0px, var(--queen-pink) 15px, #F8D7E6 15px, #F8D7E6 30px)" }}>
      <Topbar />

      <div className="home" style={{ minHeight: "calc(100vh - 70px)", padding: "20px" }}>
        <BookFrame>
          {/* DECORAÇÕES */}
          <img src={lacinho} alt="Lacinho Decorativo" className="pet pet-lacinho" />
          <img src={bambi} alt="Bambi Fofo" className="pet pet-bambi" />

          {/* MENSAGEM DE BEM-VINDO E LOGO PIPO */}
          <div className="title-area" style={{ textAlign: "center" }}>
            <span className="welcome-subtitle" style={{ display: "block", marginBottom: "8px" }}>
              Bem-vindo ao
            </span>

            {/* LOGO DA IMAGEM (CONTÉM O TEXTO PIPO ESTILIZADO) */}
            <img
              src="/pipo-logo.png"
              alt="Logo Pipo"
              style={{ width: "230px", height: "auto", margin: "0 auto 8px auto", filter: "drop-shadow(0 4px 10px rgba(58, 52, 91, 0.2))" }}
            />

            <h2 className="diary-title" style={{ fontSize: "1.7rem", color: "var(--middle-purple)", fontWeight: "bold", margin: 0 }}>
              ♡ PipobookPipo ♡
            </h2>
          </div>

          {/* TEXTO DE BOAS-VINDAS DO CARD */}
          <p className="welcome-text" style={{ marginTop: "15px" }}>
            Escreva suas histórias, organize capítulos e transforme tudo em um livro! Um espaço aconchegante para leitores e escritores lerem, curtirem e publicarem memórias.
          </p>

          {/* BOTÕES DE NAVEGAÇÃO CONFORME PAPEL (LEITOR VS ESCRITOR) */}
          <div className="home-buttons">
            <Link to="/feed">
              <button className="btn-primary">
                📜 Feed de Histórias (Scroll de Leitura)
              </button>
            </Link>

            {user && user.role === "writer" ? (
              <Link to="/create">
                <button className="btn-secondary">
                  ✍️ Criar Nova História
                </button>
              </Link>
            ) : (
              <Link to="/become-writer">
                <button className="btn-secondary" style={{ background: "var(--middle-purple)" }}>
                  ✨ Quero me Tornar Escritor!
                </button>
              </Link>
            )}

            <Link to="/stories">
              <button className="btn-outline">
                📚 Ver Estante de Livros
              </button>
            </Link>
          </div>
        </BookFrame>
      </div>
    </div>
  );
}
