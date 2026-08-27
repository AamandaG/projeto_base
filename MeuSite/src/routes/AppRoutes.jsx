import { Route, Routes } from "react-router-dom";

/* PÁGINAS */
import Chapters from "../pages/Chapters";
import CreateChapter from "../pages/CreateChapter";
import EditChapter from "../pages/EditChapter";
import EditStory from "../pages/EditStory";
import Home from "../pages/Home";
import ReadChapter from "../pages/ReadChapter";
import Stories from "../pages/Stories";
import AuthPage from "../pages/AuthPage";
import ExploreFeed from "../pages/ExploreFeed";
import BecomeWriter from "../pages/BecomeWriter";

export default function AppRoutes() {
  return (
    <Routes>
      {/* HOME */}
      <Route path="/" element={<Home />} />

      {/* AUTENTICAÇÃO (LOGIN E CADASTRO LEITOR/ESCRITOR) */}
      <Route path="/login" element={<AuthPage />} />

      {/* FEED DE LEITURA (SCROLL COM HISTÓRIAS POSTADAS) */}
      <Route path="/feed" element={<ExploreFeed />} />

      {/* TORNA-SE ESCRITOR */}
      <Route path="/become-writer" element={<BecomeWriter />} />

      {/* HISTÓRIAS */}
      <Route path="/stories" element={<Stories />} />

      {/* EDITAR HISTÓRIA */}
      <Route path="/edit-story/:storyTitle" element={<EditStory />} />

      {/* CAPÍTULOS */}
      <Route path="/chapters" element={<Chapters />} />

      {/* CRIAR CAPÍTULO OU HISTÓRIA */}
      <Route path="/create" element={<CreateChapter />} />

      {/* LEITURA */}
      <Route path="/chapter/:id" element={<ReadChapter />} />

      {/* EDIÇÃO DE CAPÍTULO */}
      <Route path="/edit/:id" element={<EditChapter />} />
    </Routes>
  );
}
