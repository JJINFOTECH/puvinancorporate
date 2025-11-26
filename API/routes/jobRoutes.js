const express = require('express');
const { getJob, addJob, updateJob, getJobById, deleteJob } = require('../controllers/jobController');
const router = express.Router();


router.get('/' , getJob);
router.get('/:id', getJobById);
router.post('/createjob' , addJob);
router.put('/:id', updateJob);
router.delete('/:id', deleteJob);

module.exports = router ;