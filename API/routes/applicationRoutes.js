const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const { applyForJob, getApplication, updateApplicationStatus, deleteApplication, getApplicationById } = require('../controllers/applicationController');

router.get('/' , getApplication);
router.get('/:id' , getApplicationById);
router.post('/applyforjob' , upload.single('resume') , applyForJob);
router.put('/status/:id' , updateApplicationStatus);
router.delete('/:id', deleteApplication);

module.exports = router ;