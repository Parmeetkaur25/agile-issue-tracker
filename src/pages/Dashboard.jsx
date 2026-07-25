import "../styles/dashboard.css";

import ProjectCard from "../components/cards/ProjectCard";

import { useProjects } from "../hooks/useProjects";

function Dashboard() {
  const {
    data: projects,
    isLoading,
    isError,
    error,
  } = useProjects();

  if (isLoading) {
    return (
      <section className="dashboard">
        <h2>Loading projects...</h2>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="dashboard">
        <h2>Something went wrong!</h2>

        <p>{error.message}</p>
      </section>
    );
  }

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <h1>Agile Issue Tracker</h1>

        <p>
          Select a project to view its Kanban board.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={{
              id: project.id,
              title: project.name,
              description: project.description,
            }}
          />
        ))}
      </div>
    </section>
  );
}

export default Dashboard;