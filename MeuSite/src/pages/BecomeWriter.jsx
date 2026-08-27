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

      <div style={{ padding: "40px 20px" }}>
        <BookFrame>
          <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
            <span style={{ fontSize: "3rem" }}>✍️✨</span>
            <span className="script-font" style={{ fontSize: "2rem", color: "var(--middle-purple)", display: "block" }}>
              liberte sua imaginação...
            </span>
            <h1 style={{ fontSize: "2.5rem", color: "var(--jacarta)", margin: "6px 0 15px 0" }}>
              Tornar-se um Escritor
            </h1>

            <p style={{ color: "var(--brown-chocolate)", fontSize: "1.15rem", lineHeight: "1.6", marginBottom: "25px" }}>
              Quer começar a postar seus próprios livros, escrever capítulos e personalizar seu diário de histórias? Atualize seu perfil de leitor gratuitamente!
            </p>

            <div style={{ background: "#FFF0F6", padding: "20px", borderRadius: "18px", border: "2px dashed var(--middle-purple)", marginBottom: "30px", textAlign: "left" }}>
              <h3 style={{ color: "var(--jacarta)", marginTop: 0, marginBottom: "10px", fontFamily: "Playfair Display" }}>
                ✨ O que você ganha como Escritor:
              </h3>
              <ul style={{ color: "var(--brown-chocolate)", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <li>📖 Criar histórias com capa, sinopse e nome de autor(a).</li>
                <li>📝 Escrever capítulos pautados e escolher fotos estilo polaroid.</li>
                <li>💌 Receber recadinhos e curtidas de outros leitores.</li>
                <li>🎨 Acesso ao Estúdio Completo do Diário!</li>
              </ul>
            </div>

            {currentUser && currentUser.role === "writer" ? (
              <div>
                <p style={{ color: "var(--old-lavender)", fontWeight: "bold", fontSize: "1.1rem", marginBottom: "15px" }}>
                  🎉 Você já é um Escritor cadastrado!
                </p>
                <Link to="/create" className="btn-primary" style={{ padding: "12px 24px", fontSize: "1rem" }}>
                  ✏️ Ir para o Estúdio de Criação
                </Link>
              </div>
            ) : (
              <button onClick={handleUpgrade} className="btn-primary" style={{ padding: "14px 28px", fontSize: "1.1rem" }}>
                ✨ Quero me Tornar um Escritor Agora!
              </button>
            )}
          </div>
        </BookFrame>
      </div>
    </div>
  );
}
