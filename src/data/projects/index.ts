import { unimeProject } from './unimeNail';
import { digitalRoomProject, loadplanProject } from './studioProjects';
import type { ProjectDefinition } from './types';

export { unimeProject } from './unimeNail';
export type { ProjectDefinition, ProjectProgress } from './types';

export const projects: readonly ProjectDefinition[] = [
  unimeProject,
  digitalRoomProject,
  loadplanProject,
];

export function getProject(id: string | undefined) {
  return projects.find((project) => project.id === id?.toLowerCase());
}

export function projectPath(project: ProjectDefinition) {
  return `/projects/${encodeURIComponent(project.id)}`;
}

export function publicProjectUrl(value?: string) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export function projectMediaUrl(value?: string) {
  if (!value?.startsWith('/media/')) return publicProjectUrl(value);
  const origin = 'https://portfolio.invalid';
  const url = new URL(value, origin);
  return url.origin === origin && url.pathname.startsWith('/media/')
    ? `${url.pathname}${url.search}`
    : null;
}
