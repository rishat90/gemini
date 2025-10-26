import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllProjects } from '../services/projectService'; // We will create this service next
import './ProjectsList.css'; // We will create this file next

function ProjectsList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getAllProjects();
        setProjects(data);
      } catch (err) {
        setError('Failed to fetch projects.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) {
    return <div className="container">Loading projects...</div>;
  }

  if (error) {
    return <div className="container error-message">{error}</div>;
  }

  return (
    <div className="projects-list-container">
      <h1>My Projects</h1>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            {project.imageUrl && <img src={project.imageUrl} alt={project.title} className="project-image" />}
            <h2><Link to={`/projects/${project.slug}`}>{project.title}</Link></h2>
            <p>{project.description.substring(0, 150)}...</p>
            <Link to={`/projects/${project.slug}`} className="view-details">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectsList;