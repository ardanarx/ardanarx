import { cache } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectBySlug } from '@/lib/data';
import { formatContent } from '@/lib/sanitize';
import { safeHttpUrl } from '@/lib/format';
import { getProjectCategory, getProjectFocus, getProjectType } from '@/lib/projects';

export const revalidate = 60;

const loadProject = cache(getProjectBySlug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: project } = await loadProject(slug);
  if (!project) return { title: 'Project not found' };

  return {
    title: project.title || 'Project',
    description: project.description || undefined,
    openGraph: { title: project.title || 'Project', description: project.description || undefined },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const { data: project, error } = await loadProject(slug);

  if (error) throw error; // ditangkap oleh app/(site)/error.jsx
  if (!project) notFound();

  const thumbnail = safeHttpUrl(project.thumbnail);
  const websiteUrl = safeHttpUrl(project.project_url);
  const githubUrl = safeHttpUrl(project.github_url);
  const html = formatContent(project.content);

  return (
    <main>
      <div id="projectContent">
        <section className="project-detail-hero section-light">
          <div className="project-detail-inner">
            <span className="project-detail-label">PROJECT — {getProjectCategory(project)}</span>
            <h1 className="project-detail-title">{project.title || 'Untitled Project'}</h1>
            <p className="project-detail-intro">{project.description || ''}</p>

            <div className="project-meta">
              <div className="project-meta-item">
                <span className="project-meta-label">Type</span>
                <span className="project-meta-value">{getProjectType(project)}</span>
              </div>
              <div className="project-meta-item">
                <span className="project-meta-label">Focus</span>
                <span className="project-meta-value">{getProjectFocus(project)}</span>
              </div>
              <div className="project-meta-item">
                <span className="project-meta-label">Status</span>
                <span className="project-meta-value">
                  {project.status === 'published' ? 'Published' : 'Draft'}
                </span>
              </div>
            </div>

            {thumbnail && (
              <div className="project-thumbnail">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumbnail}
                  alt={project.title || 'Project'}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}
          </div>
        </section>

        {/* HTML sudah disanitasi di server (lib/sanitize.js) */}
        <article className="project-detail-content" dangerouslySetInnerHTML={{ __html: html }} />

        {(websiteUrl || githubUrl) && (
          <div className="project-explore">
            <div className="project-detail-content">
              <div className="project-explore-title">Explore</div>
              <div className="project-explore-links">
                {websiteUrl && (
                  <a href={websiteUrl} target="_blank" rel="noopener noreferrer">
                    Visit Website
                  </a>
                )}
                {githubUrl && (
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                    View on GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="project-back">
        <Link href="/project">← Back to Projects</Link>
      </div>
    </main>
  );
}
