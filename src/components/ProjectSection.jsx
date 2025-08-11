import projects from "../assets/data/projects.json";

export default function ProjectSection() {
  return (
    <section id="projects" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-secondary mb-8">Projects</h2>

        {projects.length === 0 ? (
          <p className="text-center text-muted text-lg h-screen">
            No projects available yet
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.id}/>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({project}) {
  return (
    <div
      
      className="bg-background rounded-lg shadow-theme hover:scale-[101%] transition overflow-hidden"
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-secondary">
          {project.title}
        </h3>
        <p className="text-muted text-sm mt-2">
          {project.description}
        </p>
      </div>
    </div>
  )
}
