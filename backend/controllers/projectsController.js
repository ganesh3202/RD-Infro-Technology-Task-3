const db = require('../models/db');

// GET /api/projects
const getAllProjects = (req, res, next) => {
  try {
    const projects = db.readData('projects');
    res.status(200).json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    next(error);
  }
};

// POST /api/projects
const createProject = (req, res, next) => {
  try {
    const projects = db.readData('projects');
    const newProject = {
      id: `proj-${Date.now()}`,
      title: req.body.title,
      difficulty: req.body.difficulty,
      description: req.body.description,
      features: req.body.features || [],
      technologies: req.body.technologies || []
    };
    projects.push(newProject);
    db.writeData('projects', projects);
    res.status(201).json({ success: true, message: 'Project created successfully', data: newProject });
  } catch (error) {
    next(error);
  }
};

// PUT /api/projects/:id
const updateProject = (req, res, next) => {
  try {
    const projects = db.readData('projects');
    const projectIndex = projects.findIndex(p => p.id === req.params.id);
    if (projectIndex === -1) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    const updatedProject = {
      ...projects[projectIndex],
      title: req.body.title,
      difficulty: req.body.difficulty,
      description: req.body.description,
      features: req.body.features || projects[projectIndex].features,
      technologies: req.body.technologies || projects[projectIndex].technologies
    };

    projects[projectIndex] = updatedProject;
    db.writeData('projects', projects);
    res.status(200).json({ success: true, message: 'Project updated successfully', data: updatedProject });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/projects/:id
const deleteProject = (req, res, next) => {
  try {
    const projects = db.readData('projects');
    const filteredProjects = projects.filter(p => p.id !== req.params.id);
    if (projects.length === filteredProjects.length) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    db.writeData('projects', filteredProjects);
    res.status(200).json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProjects,
  createProject,
  updateProject,
  deleteProject
};
