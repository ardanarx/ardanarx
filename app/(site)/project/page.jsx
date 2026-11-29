import Link from 'next/link';
import { getPublishedProjects } from '@/lib/data';
import { getProjectCategory, getProjectNumber, normalizeTechStack } from '@/lib/projects';

export const revalidate = 60;
export const metadata = {
  title: 'Projects',
  description: 'A collection of projects, digital systems, experiments, and ideas I’ve worked on.',
};

export default async function ProjectsPage() {
  const { data: projects, error } = await getPublishedProjects();

  return (
    <main>
      <section className="projects-hero section-light">
        <div className="content">
          <h1>
            Things I’ve<br />
            Built &amp; Explored
          </h1>
          <p>
            A collection of projects, digital systems, experiments, and ideas I’ve worked on along
            the way. Some are businesses, some are personal projects, and others are simply things I
            built to learn something new.
          </p>
        </div>
      </section>

      <section className="projects-list section-white" id="projectsList">
        {error ? (
          <div className="projects-message">
            <h2>Unable to Load Projects</h2>
            <p>Unable to connect to the Projects database. Please try again later.</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="projects-message">
            <h2>No Projects Yet</h2>
            <p>Published projects will appear here.</p>
          </div>
        ) : (
          projects.map((project, index) => {
            const tags = normalizeTechStack(project.tech_stack);
            return (
              <article className="project-item" key={project.id}>
                <span className="project-number">
                  {getProjectNumber(project, index)} — {getProjectCategory(project)}
                </span>
                <h2>{project.title || 'Untitled Project'}</h2>
                <p>{project.description || ''}</p>
                {tags.length > 0 && (
                  <div className="project-tags">
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                )}
                {project.slug && (
                  <Link href={`/project/${encodeURIComponent(project.slug)}`} className="project-link">
                    View Project
                  </Link>
                )}
              </article>
            );
          })
        )}
      </section>
    </main>
  );
}
