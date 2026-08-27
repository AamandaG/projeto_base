import { useEffect, useState } from "react";
import BookLayout from "../components/BookLayout";
import Sidebar from "../components/Sidebar";
import { getChapters, updateChapter, saveChapter } from "../services/storage";
import "../styles/editor.css";

export default function Editor() {
  const [chapters, setChapters] = useState([]);
  const [currentChapter, setCurrentChapter] = useState(null);

  useEffect(() => {
    const saved = getChapters();
    setChapters(saved);
    if (saved.length > 0) {
      setCurrentChapter(saved[0]);
    }
  }, []);

  function createNewChapter() {
    const newChap = saveChapter({
      title: "Novo capítulo",
      content: "",
      storyTitle: "Meu Diário de Memórias"
    });
    const updated = getChapters();
    setChapters(updated);
    setCurrentChapter(newChap);
  }

  function handleUpdateField(field, value) {
    if (!currentChapter) return;
    const updated = updateChapter(currentChapter.id, { [field]: value });
    if (updated) {
      setCurrentChapter(updated);
      setChapters(getChapters());
    }
  }

  return (
    <BookLayout
      sidebar={
        <Sidebar
          chapters={chapters}
          currentChapter={currentChapter}
          setCurrentChapter={setCurrentChapter}
          createNewChapter={createNewChapter}
        />
      }
    >
      {currentChapter ? (
        <div className="editor-paper" style={{ padding: "10px" }}>
          <input
            className="chapter-title-input"
            value={currentChapter.title}
            onChange={(e) => handleUpdateField("title", e.target.value)}
            placeholder="Título do capítulo"
          />

          <textarea
            className="chapter-textarea"
            value={currentChapter.content}
            onChange={(e) => handleUpdateField("content", e.target.value)}
            placeholder="Escreva seu capítulo aqui..."
          />
        </div>
      ) : (
        <div style={{ textAlign: "center", paddingTop: "80px" }}>
          <h3>Nenhum capítulo selecionado</h3>
        </div>
      )}
    </BookLayout>
  );
}