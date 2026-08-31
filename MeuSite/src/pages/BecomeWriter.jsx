import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getCurrentUser, upgradeToWriter } from "../services/auth";
import Topbar from "../components/Topbar";
import BookFrame from "../components/BookFrame";
import "../styles/global.css";

export default function BecomeWriter() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(getCurrentUser());

  const handleUpgrade = () => {
    const updated = upgradeToWriter();
    setCurrentUser(updated);
    alert("Parabéns! 🎉 Seu perfil foi atualizado para ESCRITOR. Você já pode criar e publicar suas histórias!");
    navigate("/create");
    window.location.reload();
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--queen-pink)", backgroundImage: "repeating-linear-gradient(45deg, var(--queen-pink) 0px, var(--queen-pink) 15px, #F8D7E6 15px, #F8D7E6 30px)" }}>
      <Topbar />

      <div style={{ padding: "20px 10px" }}>
        <BookFrame>
          <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center", width: "100%" }}>
            <span style={{ fontSize: "2.8rem" }}>✍️✨</span>
            <span className="script-font" style={{ fontSize: "2rem", color: "var(--middle-purple)", display: "block" }}>
              liberte sua imaginação...
            </span>
            <h1 style={{ fontSize: "2.2rem", color: "var(--jacarta)", margin: "6px 0 15px 0", lineHeight: "1.2" }}>
              Tornar-se um Escritor
            </h1>

            <p style={{ color: "var(--brown-chocolate)", fontSize: "1.05rem", lineHeight: "1.6", marginBottom: "25px" }}>
              Quer começar a postar seus próprios livros, escrever capítulos e personalizar seu diário de histórias? Atualize seu perfil de leitor gratuitamente!
            </p>

            <div style={{ background: "#FFF0F6", padding: "18px 14px", borderRadius: "18px", border: "2px dashed var(--middle-purple)", marginBottom: "25px", textAlign: "left" }}>
              <h3 style={{ color: "var(--jacarta)", marginTop: 0, marginBottom: "10px", fontFamily: "Playfair Display", fontSize: "1.2rem" }}>
                ✨ O que você ganha como Escritor:
              </h3>
              <ul style={{ color: "var(--brown-chocolate)", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.95rem" }}>
                <li>📖 Criar histórias com capa, sinopse e nome de autor(a).</li>
                <li>📝 Escrever capítulos pautados e escolher fotos estilo polaroid.</li>
                <li>💌 Receber recadinhos e curtidas de outros leitores.</li>
                <li>🎨 Acesso ao Estúdio Completo do Diário!</li>
              </ul>
            </div>

            {currentUser && currentUser.role === "writer" ? (
              <div>
                <p style={{ color: "var(--old-lavender)", fontWeight: "bold", fontSize: "1.05rem", marginBottom: "15px" }}>
                  🎉 Você já é um Escritor cadastrado!
                </p>
                <Link to="/create" className="btn-primary" style={{ padding: "12px 24px", fontSize: "1rem", textDecoration: "none" }}>
                  ✏️ Ir para o Estúdio de Criação
                </Link>
              </div>
            ) : (
              <button onClick={handleUpgrade} className="btn-primary" style={{ padding: "14px 24px", fontSize: "1.05rem", width: "100%", maxWidth: "380px" }}>
                ✨ Quero me Tornar um Escritor Agora!
              </button>
            )}
          </div>
        </BookFrame>
      </div>
    </div>
  );
}
