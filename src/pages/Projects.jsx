import styles from './Projects.module.css';

function Projects() {

  const projects = [
    {
      id: 1,
      name: 'Course Registration System',
      description:
        'A web application to manage student course registrations.',
      tech: 'React, Node.js, MySQL'
    },

    {
      id: 2,
      name: 'SubTrack',
      description:
        'A subscription management platform to manage different plans.',
      tech: 'React, Express, MongoDB'
    },

    {
      id: 3,
      name: 'TextUtils',
      description:
        'A text utility application with multiple text operations.',
      tech: 'React, JavaScript, CSS'
    }
  ];

  return (
    <div className={styles.projects}>

      <h1>My Projects</h1>

      <p className={styles.subtitle}>
        Here are some of my recent projects.
      </p>

      <div className={styles.projectContainer}>

        {projects.map((project) => (

          <div className={styles.card} key={project.id}>

            <h2>{project.name}</h2>

            <p>{project.description}</p>

            <h4>Technologies Used:</h4>

            <span>{project.tech}</span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Projects;