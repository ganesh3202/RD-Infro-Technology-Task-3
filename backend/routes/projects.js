const express = require('express');
const router = express.Router();
const projectsController = require('../controllers/projectsController');
const { validateProject } = require('../middleware/validation');

router.get('/', projectsController.getAllProjects);
router.post('/', validateProject, projectsController.createProject);
router.put('/:id', validateProject, projectsController.updateProject);
router.delete('/:id', projectsController.deleteProject);

module.exports = router;
