// URL 是当前页面的唯一来源；场景状态将来独立接入，不复制路由状态。
import { Navigate, Route, Routes, useMatch } from 'react-router-dom';
import { pages } from '../data/pages';
import { HomePage } from '../features/home/HomePage';
import { PlaceholderPage } from '../features/pages/PlaceholderPage';
import { NotFoundPage } from '../features/pages/NotFoundPage';
import { AppShell } from './AppShell';
import { LanguageProvider } from '../i18n/LanguageProvider';
import { ContactPage } from '../features/contact/ContactPage';
import { LibraryPage } from '../features/library/LibraryPages';
import { getResource } from '../data/resources';
import { getMenuCategory } from '../data/library/config';
import { getProject, projectPath, unimeProject } from '../data/projects';

function RoomRoute() {
  const match = useMatch('/library/:slug');
  const project = useMatch('/projects/:slug');
  const missing =
    (match && !getResource(match.params.slug) && !getMenuCategory(match.params.slug)) ||
    (project && !getProject(project.params.slug));
  return missing ? <NotFoundPage /> : <HomePage />;
}

export function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route element={<AppShell />}>
          <Route element={<RoomRoute />}>
            <Route index element={null} />
            <Route path="library/:slug" element={null} />
            <Route path="projects" element={null} />
            <Route path="projects/:slug" element={null} />
          </Route>
          <Route path="library" element={<LibraryPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route
            path="projects/unimi-now"
            element={<Navigate to={projectPath(unimeProject)} replace />}
          />
          <Route
            path="projects/unime-nails"
            element={<Navigate to={projectPath(unimeProject)} replace />}
          />
          {pages
            .filter((page) => !['/contact', '/library', '/projects'].includes(page.path))
            .map((page) => (
              <Route key={page.path} path={page.path} element={<PlaceholderPage page={page} />} />
            ))}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </LanguageProvider>
  );
}
