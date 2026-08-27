import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Topbar from "../components/Topbar";
import ShareModal from "../components/ShareModal";
import { getStoriesList, getStories, getChapterLikes, toggleLikeChapter } from "../services/storage";
import { getCurrentUser } from "../services/auth";
import "../styles/global.css";

export default function ExploreFeed() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const [storiesList, setStoriesList] = useState([]);
  const [storiesMap, setStoriesMap] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [shareTitle, setShareTitle] = useState(null);
  const [likesMapState, setLikesMapState] = useState({});

  // Estado da História Selecionada para abrir o Modal de Sinopse & Capítulos
  const [selectedStory, setSelectedStory] = useState(null);

  useEffect(() => {
    const list = getStoriesList();
    const map = getStories();
    setStoriesList(list);
    setStoriesMap(map);
  }, []);

  const handleLike = (chapterId, e) => {
    e.stopPropagation();
    const newCount = toggleLikeChapter(chapterId);
    setLikesMapState((prev) => ({ ...prev, [chapterId]: newCount }));
  };

  // Filtrar histórias por busca
  const filteredStories = storiesList.filter((s) => {
    const query = searchQuery.toLowerCase();
    const matchesTitle = s.title.toLowerCase().includes(query);
    const matchesAuthor = (s.author || "").toLowerCase().includes(query);
    const matchesDesc = (s.description || "").toLowerCase().includes(query);
    return matchesTitle || matchesAuthor || matchesDesc;
  });

  return (
    <div style={{ minHeight: "100vh", background: "var(--queen-pink)", backgroundImage: "repeating-linear-gradient(45deg, var(--queen-pink) 0px, var(--queen-pink) 15px, #F8D7E6 15px, #F8D7E6 30px)" }}>
      <Topbar />

      <main style={{ maxWidth: "1000px", margin: "0 auto", padding: "40px 20px" }}>
        {/* CABEÇALHO DO FEED DO LEITOR */}
        <div style={{ background: "var(--paper-bg)", border: "3px solid var(--middle-purple)", borderRadius: "28px", padding: "30px 35px", marginBottom: "35px", boxShadow: "0 15px 35px rgba(58, 52, 91, 0.15)", textAlign: "center" }}>
          <span className="script-font" style={{ fontSize: "2.2rem", color: "var(--middle-purple)" }}>
            estante virtual de livros...
          </span>
          <h1 style={{ fontSize: "2.4rem", color: "var(--jacarta)", margin: "4px 0 10px 0" }}>
            📚 Explore as Capas dos Livros
          </h1>
          <p style={{ color: "var(--brown-chocolate)", fontSize: "1.05rem", maxWidth: "600px", margin: "0 auto 20px auto" }}>
            Clique na capa de qualquer livro para abrir e ler a sinopse. Depois escolha o capítulo que deseja ler!
          </p>

          {/* BARRA DE PESQUISA */}
          <div style={{ display: "flex", gap: "10px", maxWidth: "500px", margin: "0 auto" }}>
            <input
              type="text"
              className="form-input"
              placeholder="🔍 Buscar por título da história ou autor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ borderRadius: "20px", padding: "10px 18px", fontSize: "0.95rem" }}
            />
          </div>

          {currentUser && currentUser.role === "reader" && (
            <div style={{ marginTop: "15px", paddingTop: "12px", borderTop: "1.5px dashed var(--middle-purple)", fontSize: "0.9rem", color: "var(--old-lavender)" }}>
              Você está navegando como <strong>Leitor(a)</strong>. Quer publicar o seu próprio livro?{" "}
              <Link to="/become-writer" style={{ color: "var(--brown-chocolate)", fontWeight: "bold" }}>
                ✨ Quero me tornar um Escritor
              </Link>
            </div>
          )}
        </div>

        {/* GRADE APENAS COM AS CAPAS DOS LIVROS */}
        {filteredStories.length === 0 ? (
          <div style={{ background: "white", padding: "40px", borderRadius: "20px", textAlign: "center", border: "2px dashed var(--middle-purple)" }}>
            <span style={{ fontSize: "2.5rem" }}>🔍</span>
            <h3 style={{ color: "var(--jacarta)", margin: "10px 0 6px 0" }}>Nenhuma história encontrada</h3>
            <p style={{ color: "var(--old-lavender)" }}>Tente pesquisar por outros termos!</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "30px" }}>
            {filteredStories.map((story) => {
              const chapters = storiesMap[story.title] || [];
              return (
                <div
                  key={story.id || story.title}
                  onClick={() => setSelectedStory(story)}
                  style={{
                    background: "var(--paper-bg)",
                    border: "3px solid var(--middle-purple)",
                    borderRadius: "22px",
                    padding: "18px",
                    boxShadow: "0 10px 25px rgba(58, 52, 91, 0.15)",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    position: "relative"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
                    e.currentTarget.style.borderColor = "var(--brown-chocolate)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0px) scale(1)";
                    e.currentTarget.style.borderColor = "var(--middle-purple)";
                  }}
                >
                  {/* FITA ADESIVA NA CAPA DO LIVRO */}
                  <div style={{ position: "absolute", top: "-8px", left: "50%", transform: "translateX(-50%) rotate(-1deg)", width: "55px", height: "16px", background: "rgba(243, 200, 221, 0.85)", border: "1px dashed rgba(209, 131, 169, 0.6)", zIndex: 2 }} />

                  {/* CAPA DO LIVRO */}
                  <div style={{ width: "100%", height: "230px", background: "white", padding: "6px", borderRadius: "12px", border: "1px solid #E5D5DF", boxShadow: "0 4px 12px rgba(0,0,0,0.12)", marginBottom: "14px", overflow: "hidden" }}>
                    {story.coverImage ? (
                      <img src={story.coverImage} alt={story.title} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "8px" }} />
                    ) : (
                      <div style={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center", background: "var(--queen-pink)", color: "var(--jacarta)", fontSize: "2rem" }}>
                        📚
                      </div>
                    )}
                  </div>

                  {/* TÍTULO E AUTOR DO LIVRO */}
                  <h3 style={{ fontSize: "1.25rem", color: "var(--jacarta)", fontFamily: "Playfair Display", margin: "0 0 4px 0", lineHeight: "1.2" }}>
                    {story.title}
                  </h3>

                  <span style={{ fontSize: "0.82rem", color: "var(--old-lavender)", fontWeight: "500", marginBottom: "12px" }}>
                    ✍️ {story.author || "Autor Anônimo"}
                  </span>

                  <div style={{ marginTop: "auto", width: "100%" }}>
                    <span style={{ display: "inline-block", background: "#FFF0F6", border: "1px solid var(--middle-purple)", color: "var(--brown-chocolate)", padding: "4px 10px", borderRadius: "10px", fontSize: "0.78rem", fontWeight: "bold", marginBottom: "10px" }}>
                      📖 {chapters.length} capítulo(s)
                    </span>

                    <button className="btn-primary" style={{ width: "100%", fontSize: "0.85rem", padding: "8px" }}>
                      ✨ Ver Sinopse
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* MODAL DE DETALHES DO LIVRO (SINOPSE & CAPÍTULOS AO CLICAR NA CAPA) */}
      {selectedStory && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(58, 52, 91, 0.65)", backdropFilter: "blur(5px)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999, padding: "20px" }}>
          <div style={{ background: "var(--paper-bg)", border: "3px solid var(--middle-purple)", borderRadius: "30px", padding: "35px", maxWidth: "680px", width: "100%", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 50px rgba(58, 52, 91, 0.35)", position: "relative" }}>
            
            {/* BOTÃO DE FECHAR MODAL */}
            <button onClick={() => setSelectedStory(null)} style={{ position: "absolute", top: "18px", right: "20px", background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", color: "var(--old-lavender)" }}>
              ✖
            </button>

            {/* DETALHES DO LIVRO: CAPA, TÍTULO, AUTOR E SINOPSE */}
            <div style={{ display: "flex", gap: "25px", alignItems: "flex-start", flexWrap: "wrap", marginBottom: "25px", borderBottom: "2px dashed var(--middle-purple)", paddingBottom: "20px" }}>
              {selectedStory.coverImage && (
                <div style={{ width: "130px", height: "160px", background: "white", padding: "6px", borderRadius: "10px", boxShadow: "0 6px 16px rgba(0,0,0,0.15)", border: "1px solid #E5D5DF", transform: "rotate(-2deg)", flexShrink: 0 }}>
                  <img src={selectedStory.coverImage} alt={selectedStory.title} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "6px" }} />
                </div>
              )}

              <div style={{ flex: 1 }}>
                <span className="script-font" style={{ fontSize: "1.6rem", color: "var(--middle-purple)", display: "block" }}>
                  detalhes do livro...
                </span>
                <h2 style={{ fontSize: "2.2rem", color: "var(--jacarta)", margin: "0 0 6px 0", fontFamily: "Playfair Display" }}>
                  {selectedStory.title}
                </h2>
                <div style={{ fontSize: "0.9rem", color: "var(--old-lavender)", fontWeight: "bold", marginBottom: "12px", fontFamily: "Fredoka, sans-serif" }}>
                  Escrito por: <span style={{ color: "var(--brown-chocolate)" }}>{selectedStory.author || "Autor do Diário"}</span>
                </div>

                <div style={{ background: "#FFF0F6", border: "1.5px solid var(--middle-purple)", padding: "12px 16px", borderRadius: "14px" }}>
                  <strong style={{ display: "block", fontSize: "0.85rem", color: "var(--jacarta)", marginBottom: "4px" }}>
                    📜 Sinopse da História:
                  </strong>
                  <p style={{ color: "var(--brown-chocolate)", fontSize: "0.98rem", fontStyle: "italic", margin: 0, lineHeight: "1.5" }}>
                    "{selectedStory.description || "Sem sinopse cadastrada para este livro."}"
                  </p>
                </div>
              </div>
            </div>

            {/* LISTA DE CAPÍTULOS PARA LER */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3 style={{ fontFamily: "Playfair Display", color: "var(--jacarta)", margin: 0, fontSize: "1.3rem" }}>
                  📖 Capítulos Disponíveis:
                </h3>
                <button
                  className="btn-outline"
                  style={{ fontSize: "0.8rem", padding: "6px 12px" }}
                  onClick={() => setShareStoryTitle(selectedStory.title)}
                >
                  🔗 Compartilhar Livro
                </button>
              </div>

              {(!storiesMap[selectedStory.title] || storiesMap[selectedStory.title].length === 0) ? (
                <p style={{ color: "var(--old-lavender)", fontSize: "0.95rem", fontStyle: "italic", textAlign: "center", padding: "20px" }}>
                  Este livro ainda não possui capítulos publicados.
                </p>
              ) : (
                storiesMap[selectedStory.title].map((chap) => {
                  const likesCount = likesMapState[chap.id] !== undefined ? likesMapState[chap.id] : getChapterLikes(chap.id);
                  return (
                    <div
                      key={chap.id}
                      style={{
                        background: "#FFFFFF",
                        border: "1.5px solid var(--middle-purple)",
                        borderRadius: "14px",
                        padding: "14px 18px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "10px",
                        boxShadow: "0 3px 8px rgba(209, 131, 169, 0.1)"
                      }}
                    >
                      <div>
                        <div style={{ fontSize: "0.78rem", color: "var(--old-lavender)", fontFamily: "Fredoka, sans-serif", marginBottom: "3px" }}>
                          📅 {chap.date || "Sem Data"} • {chap.mood || "✨"}
                        </div>
                        <h4 style={{ fontSize: "1.15rem", color: "var(--jacarta)", margin: 0, fontFamily: "Playfair Display" }}>
                          {chap.title}
                        </h4>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <button
                          className="btn-outline"
                          onClick={(e) => handleLike(chap.id, e)}
                          style={{ fontSize: "0.8rem", padding: "6px 12px", borderRadius: "12px" }}
                        >
                          ❤️ {likesCount}
                        </button>

                        <button
                          className="btn-primary"
                          onClick={() => { setSelectedStory(null); navigate(`/chapter/${chap.id}`); }}
                          style={{ fontSize: "0.85rem", padding: "8px 16px" }}
                        >
                          📖 Ler Capítulo
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE COMPARTILHAMENTO */}
      {shareTitle && (
        <ShareModal
          title={shareTitle}
          onClose={() => setShareTitle(null)}
        />
      )}
    </div>
  );
}
