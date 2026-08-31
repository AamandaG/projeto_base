import { useState } from "react";
import "../styles/book-layout.css";

export default function BookLayout({ sidebar, children }) {
  const [mobileTab, setMobileTab] = useState("content"); // "sidebar" | "content"

  return (
    <div className="book-container">
      {/* SELETOR MOBILE ENTRE ÍNDICE E CONTEÚDO */}
      <div className="book-mobile-tab-switch">
        <button
          type="button"
          className={`book-mobile-tab-btn ${mobileTab === "sidebar" ? "active" : ""}`}
          onClick={() => setMobileTab("sidebar")}
        >
          📑 Índice & Capítulos
        </button>
        <button
          type="button"
          className={`book-mobile-tab-btn ${mobileTab === "content" ? "active" : ""}`}
          onClick={() => setMobileTab("content")}
        >
          📖 Página do Livro
        </button>
      </div>

      {/* ESPINHA DE ARGOLAS DO FICHÁRIO */}
      <div className="binder-spine">
        <div className="binder-ring" />
        <div className="binder-ring" />
        <div className="binder-ring" />
        <div className="binder-ring" />
        <div className="binder-ring" />

        {/* FITA MARCADO DE PÁGINA COM PINGENTE */}
        <div className="binder-charm-ribbon">
          <div className="binder-charm" title="Meu Diário ♡">
            🐰
          </div>
        </div>
      </div>

      {/* PÁGINA ESQUERDA (SIDEBAR & BOLSO) */}
      <div className={`book-left ${mobileTab === "sidebar" ? "mobile-visible" : "mobile-hidden"}`}>
        {sidebar}
        <div className="pocket-decoration">
          <div className="pocket-lace-trim" />
        </div>
      </div>

      {/* PÁGINA DIREITA (FOLHA PAUTADA DE LEITURA/EDIÇÃO) */}
      <div className={`book-right ${mobileTab === "content" ? "mobile-visible" : "mobile-hidden"}`}>
        {children}

        {/* MINI PLAYER DE ÁUDIO ESTÉTICO NO RODAPÉ DA PÁGINA */}
        <div className="page-footer-player">
          <div className="player-controls">
            <span>⏮</span>
            <span>▶</span>
            <span>⏭</span>
          </div>
          <div className="player-time">
            <span>0:42</span>
            <div className="player-bar">
              <div className="player-progress" />
            </div>
            <span>1:43</span>
            <span style={{ fontSize: "1.1rem" }}>🐻</span>
          </div>
        </div>
      </div>
    </div>
  );
}