import { useState } from "react";
import "../styles/global.css";

export default function ShareModal({ title, url, onClose }) {
  const [copied, setCopied] = useState(false);

  const shareUrl = url || window.location.href;
  const shareText = `Venha ler "${title}" no meu Storybook Diary! 📖✨`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + " " + shareUrl)}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
  const pinterestUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(shareUrl)}&description=${encodeURIComponent(shareText)}`;

  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(58, 52, 91, 0.6)", backdropFilter: "blur(4px)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999, padding: "20px" }}>
      <div style={{ background: "var(--paper-bg)", border: "3px solid var(--middle-purple)", borderRadius: "28px", padding: "30px", maxWidth: "480px", width: "100%", boxShadow: "0 20px 40px rgba(58, 52, 91, 0.3)", position: "relative", textAlign: "center" }}>
        
        {/* BOTÃO FECHAR */}
        <button onClick={onClose} style={{ position: "absolute", top: "15px", right: "15px", background: "none", border: "none", fontSize: "1.4rem", cursor: "pointer", color: "var(--old-lavender)" }}>
          ✖
        </button>

        <span className="script-font" style={{ fontSize: "1.8rem", color: "var(--middle-purple)" }}>
          compartilhe amor...
        </span>
        <h2 style={{ fontSize: "1.8rem", color: "var(--jacarta)", margin: "4px 0 15px 0" }}>
          🔗 Compartilhar História
        </h2>
        <p style={{ color: "var(--brown-chocolate)", fontSize: "0.95rem", marginBottom: "20px" }}>
          Envie para seus amigos e redes sociais para que todos possam ler suas páginas!
        </p>

        {/* REDES SOCIAIS */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "20px" }}>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn" style={{ background: "#25D366", color: "white", textDecoration: "none", padding: "12px", borderRadius: "14px", fontWeight: "bold" }}>
            💬 WhatsApp
          </a>
          <a href={twitterUrl} target="_blank" rel="noopener noreferrer" className="btn" style={{ background: "#1DA1F2", color: "white", textDecoration: "none", padding: "12px", borderRadius: "14px", fontWeight: "bold" }}>
            🐦 X / Twitter
          </a>
          <a href={pinterestUrl} target="_blank" rel="noopener noreferrer" className="btn" style={{ background: "#E60023", color: "white", textDecoration: "none", padding: "12px", borderRadius: "14px", fontWeight: "bold" }}>
            📌 Pinterest
          </a>
          <button onClick={handleCopyLink} className="btn-primary" style={{ padding: "12px", borderRadius: "14px" }}>
            {copied ? "✅ Copiado!" : "📋 Copiar Link"}
          </button>
        </div>

        {/* CAMPO DE LINK */}
        <div style={{ background: "#FFF0F6", border: "1.5px solid var(--middle-purple)", borderRadius: "12px", padding: "8px 12px", display: "flex", alignItems: "center", gap: "8px" }}>
          <input type="text" readOnly value={shareUrl} style={{ width: "100%", background: "transparent", border: "none", fontSize: "0.85rem", color: "var(--brown-chocolate)", outline: "none" }} />
          <button onClick={handleCopyLink} className="btn-secondary" style={{ fontSize: "0.75rem", padding: "6px 10px" }}>
            Copiar
          </button>
        </div>

        {copied && (
          <div style={{ color: "var(--old-lavender)", fontSize: "0.85rem", marginTop: "10px", fontWeight: "bold" }}>
            ✨ Link copiado para a área de transferência!
          </div>
        )}
      </div>
    </div>
  );
}
