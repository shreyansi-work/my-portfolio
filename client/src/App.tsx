import { RouterProvider, useRouter } from './lib/router';
import { ThemeProvider } from './lib/theme';
import { getProject } from './data/projects';
import Layout from './components/Layout';
import Home from './pages/Home';
import ProjectPage from './pages/ProjectPage';
import NotFound from './pages/NotFound';

function Routes() {
  const { path } = useRouter();
  const normalized = path.replace(/\/+$/, '') || '/';

  if (normalized === '/') {
    return (
      <Layout>
        <Home />
      </Layout>
    );
  }

  if (normalized.startsWith('/projects/')) {
    const slug = normalized.slice('/projects/'.length);
    const project = !slug.includes('/') ? getProject(slug) : undefined;
    if (project) {
      return (
        <Layout>
          <ProjectPage key={project.slug} project={project} />
        </Layout>
      );
    }
  }

  return (
    <Layout>
      <NotFound />
    </Layout>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <Routes />
      </RouterProvider>
    </ThemeProvider>
  );
}
