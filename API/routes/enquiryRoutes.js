const express = require('express');
const { createEnquiry, getEnquiry, getEnquiryById } = require('../controllers/enquiryController');
const router = express.Router();

router.get('/' , getEnquiry);
router.get('/:id' , getEnquiryById);
router.post('/createenquiry' , createEnquiry);

module.exports = router ; 