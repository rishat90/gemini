import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProjectBySlug } from '../services/projectService'; // We will create this service next
import './ProjectDetail.css'; // We will create this file next

function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const data = await getProjectBySlug(slug);
        setProject(data);
      } catch (err) {
        setError('Failed to fetch project details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [slug]);

  if (loading) {
    return <div className="container">Loading project details...</div>;
  }

  if (error) {
    return <div className="container error-message">{error}</div>;
  }

  if (!project) {
    return <div className="container">Project not found.</div>;
  }

  return (
    <div className="project-detail-container">
      {project.imageUrl && <img src={project.imageUrl} alt={project.title} className="project-detail-image" />}
      <h1>{project.title}</h1>
      <p className="project-description">{project.description}</p>
      {project.technologies && project.technologies.length > 0 && (
        <div className="project-technologies">
          <h3>Technologies Used:</h3>
          <ul>
            {project.technologies.map((tech, index) => (
              <li key={index}>{tech}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="project-links">
        {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-link">Live Demo</a>}
        {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-link">GitHub Repo</a>}
      </div>
    </div>
  );
}

export default ProjectDetail;