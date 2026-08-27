import "../styles/book-layout.css";

export default function BookLayout({ sidebar, children }) {
  return (
    <div className="book-container">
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
      <div className="book-left">
        {sidebar}
        <div className="pocket-decoration">
          <div className="pocket-lace-trim" />
        </div>
      </div>

      {/* PÁGINA DIREITA (FOLHA PAUTADA DE LEITURA/EDIÇÃO) */}
      <div className="book-right">
        {children}

        {/* MINI PLAYER DE ÁUDIO ESTÉTICO NO RODAPÉ DA PÁGINA (Inspired by Image 2) */}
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