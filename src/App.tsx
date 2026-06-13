import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import TextbookPage from './pages/TextbookPage'
import SubjectPage from './pages/SubjectPage'
import LessonPage from './pages/LessonPage'
import AnatomyPage from './pages/AnatomyPage'
import TeethPage from './pages/TeethPage'
import NotationPage from './pages/NotationPage'
import OdontogramPage from './pages/OdontogramPage'
import DiseasesPage from './pages/DiseasesPage'
import ProceduresPage from './pages/ProceduresPage'
import GlossaryPage from './pages/GlossaryPage'
import QuizPage from './pages/QuizPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="textbook" element={<TextbookPage />} />
        <Route path="textbook/:subjectId" element={<SubjectPage />} />
        <Route path="textbook/:subjectId/:chapterId/:lessonId" element={<LessonPage />} />
        <Route path="anatomy" element={<AnatomyPage />} />
        <Route path="teeth" element={<TeethPage />} />
        <Route path="notation" element={<NotationPage />} />
        <Route path="odontogram" element={<OdontogramPage />} />
        <Route path="diseases" element={<DiseasesPage />} />
        <Route path="procedures" element={<ProceduresPage />} />
        <Route path="glossary" element={<GlossaryPage />} />
        <Route path="quiz" element={<QuizPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
