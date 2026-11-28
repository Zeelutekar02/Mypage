import React, { useState } from 'react';
import './ProjectsHome.css';

const projects = [
  'Conditional Rendering',
  'FormHandle & Yup Errorhandle',
  'Formik',
  'Hook-useMemo-useRef-useCallback',
  'Input-Handle & CRUD',
  'LocalStorage',
  'Project-Category-wise-sorting',
  'React-API',
  'REDUX',
  'Rick & Morty',
  'Rick&Morty--API Calling',
  'Router',
  'Software-Postman',
  'UseContext-Hook'
];

function ProjectsHome() {
  const [selectedProject, setSelectedProject] = useState('');

  return (
    <div className="projects-home">
      {selectedProject === '' ? (
        <>
          <h1>My React Projects</h1>
          <p>Choose a project to explore</p>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <div
                className="project-card"
                key={index}
                onClick={() => setSelectedProject(project)}
              >
                <span>Project {index + 1}</span>
                <h3>{project}</h3>
                <button>Open Project</button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="project-view">
          <button onClick={() => setSelectedProject('')}>
            ← Back to Home
          </button>
          <h2>{selectedProject}</h2>
          <p>Is project ko abhi connect karna baaki hai.</p>
        </div>
      )}
    </div>
  );
}

export default ProjectsHome;