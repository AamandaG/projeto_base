import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser, registerUser } from "../services/auth";
import Topbar from "../components/Topbar";
import "../styles/global.css";

export default function AuthPage() {
  const navigate = useNavigate();
  const [isLoginMode, setIsLoginMode] = useState(true);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("reader"); // "reader" | "writer"
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      if (isLoginMode) {
        loginUser(email, password);
      } else {
        registerUser({ name, email, password, role });
      }
      navigate("/feed");
      window.location.reload();
    } catch (err) {
      setErrorMsg(err.message || "Ocorreu um erro ao processar.");
    }
  };

  const handleQuickLogin = (roleType) => {
    if (roleType === "reader") {
      loginUser("leitor@diario.com", "123");
    } else {
      loginUser("escritor@diario.com", "123");
    }
    navigate("/feed");
    window.location.reload();
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--queen-pink)", backgroundImage: "repeating-linear-gradient(45deg, var(--queen-pink) 0px, var(--queen-pink) 15px, #F8D7E6 15px, #F8D7E6 30px)" }}>
      <Topbar />

      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "20px 12px" }}>
        <div style={{ background: "var(--paper-bg)", border: "3px solid var(--middle-purple)", borderRadius: "28px", padding: "30px 20px", maxWidth: "520px", width: "100%", boxShadow: "0 20px 45px rgba(58, 52, 91, 0.2)", position: "relative" }}>
          
          <div style={{ textAlign: "center", marginBottom: "25px" }}>
            <span className="script-font" style={{ fontSize: "2.2rem", color: "var(--middle-purple)" }}>
              bem-vindo de volta...
            </span>
            <h1 style={{ fontSize: "2rem", color: "var(--jacarta)", margin: "4px 0" }}>
              {isLoginMode ? "🔑 Entrar no Diário" : "✨ Criar Sua Conta"}
            </h1>
            <p style={{ color: "var(--old-lavender)", fontSize: "0.95rem" }}>
              {isLoginMode ? "Acesse suas histórias e recadinhos salvos!" : "Escolha como deseja aproveitar a comunidade de leitores e escritores!"}
            </p>
          </div>

          {/* TESTES RÁPIDOS (1-CLICK DEMO LOGIN) */}
          <div style={{ background: "#FFF0F6", padding: "12px", borderRadius: "14px", border: "1.5px dashed var(--middle-purple)", marginBottom: "20px", textAlign: "center" }}>
            <span style={{ fontSize: "0.8rem", color: "var(--jacarta)", fontWeight: "bold", display: "block", marginBottom: "8px" }}>
              ⚡ Entrar Rápido para Testar:
            </span>
            <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
              <button type="button" className="btn-secondary" style={{ fontSize: "0.8rem", padding: "6px 12px" }} onClick={() => handleQuickLogin("reader")}>
                📖 Entrar como Leitor
              </button>
              <button type="button" className="btn-primary" style={{ fontSize: "0.8rem", padding: "6px 12px" }} onClick={() => handleQuickLogin("writer")}>
                ✍️ Entrar como Escritor
              </button>
            </div>
          </div>

          {errorMsg && (
            <div style={{ background: "#FFDDE2", border: "1.5px solid #C84B68", color: "#A02B45", padding: "10px", borderRadius: "10px", fontSize: "0.9rem", marginBottom: "15px", textAlign: "center" }}>
              ⚠️ {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {!isLoginMode && (
              <div className="form-group">
                <label>👤 Seu Nome / Apelido:</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Como quer ser chamado(a)..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>📧 E-mail:</label>
              <input
                type="email"
                className="form-input"
                placeholder="seuemail@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>🔒 Senha:</label>
              <input
                type="password"
                className="form-input"
                placeholder="Digite sua senha..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* SELEÇÃO DE PAPEL NO CADASTRO (LEITOR VS ESCRITOR) */}
            {!isLoginMode && (
              <div className="form-group">
                <label>✨ Escolha o seu Tipo de Perfil:</label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "12px", marginTop: "4px" }}>
                  <div
                    onClick={() => setRole("reader")}
                    style={{
                      border: `2px solid ${role === "reader" ? "var(--middle-purple)" : "#E8D3DF"}`,
                      background: role === "reader" ? "#FFF0F6" : "white",
                      borderRadius: "14px",
                      padding: "12px 8px",
                      cursor: "pointer",
                      textAlign: "center",
                      transition: "0.2s"
                    }}
                  >
                    <span style={{ fontSize: "1.6rem", display: "block" }}>📖</span>
                    <strong style={{ color: "var(--jacarta)", fontSize: "0.95rem" }}>Apenas Leitor</strong>
                    <span style={{ display: "block", fontSize: "0.75rem", color: "var(--old-lavender)", marginTop: "4px" }}>
                      Para ler livros, curtir e recadinhos!
                    </span>
                  </div>

                  <div
                    onClick={() => setRole("writer")}
                    style={{
                      border: `2px solid ${role === "writer" ? "var(--middle-purple)" : "#E8D3DF"}`,
                      background: role === "writer" ? "#FFF0F6" : "white",
                      borderRadius: "14px",
                      padding: "12px 8px",
                      cursor: "pointer",
                      textAlign: "center",
                      transition: "0.2s"
                    }}
                  >
                    <span style={{ fontSize: "1.6rem", display: "block" }}>✍️</span>
                    <strong style={{ color: "var(--jacarta)", fontSize: "0.95rem" }}>Quero ser Escritor</strong>
                    <span style={{ display: "block", fontSize: "0.75rem", color: "var(--old-lavender)", marginTop: "4px" }}>
                      Para criar e publicar histórias!
                    </span>
                  </div>
                </div>
              </div>
            )}

            <button type="submit" className="btn-primary" style={{ padding: "14px", fontSize: "1.05rem", marginTop: "10px" }}>
              {isLoginMode ? "🔑 Entrar" : "✨ Criar Conta"}
            </button>
          </form>

          {/* ALTERNAR ENTRE LOGIN E CADASTRO */}
          <div style={{ marginTop: "20px", textAlign: "center", borderTop: "1.5px dashed var(--middle-purple)", paddingTop: "15px" }}>
            <span style={{ fontSize: "0.9rem", color: "var(--brown-chocolate)" }}>
              {isLoginMode ? "Ainda não possui uma conta? " : "Já tem uma conta cadastrada? "}
            </span>
            <button
              onClick={() => { setIsLoginMode(!isLoginMode); setErrorMsg(""); }}
              style={{ background: "none", border: "none", color: "var(--old-lavender)", fontWeight: "bold", cursor: "pointer", fontSize: "0.9rem", textDecoration: "underline" }}
            >
              {isLoginMode ? "Cadastrar-se agora" : "Fazer Login"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
