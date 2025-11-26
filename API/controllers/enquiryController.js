const Enquiry = require('../models/Enquiry');


exports.createEnquiry = async ( req, res ) => {
    try {
        const newEnquiry = await Enquiry.create(req.body);
        res.status(201).json({ status: 'success', data: newEnquiry });
    } catch (error) {
         res.status(500).json({ status: 'error', message: error.message });
    }
}


exports.getEnquiry = async ( req , res ) => {
    try {
        const enquiry = await Enquiry.find();
         res.json({status :'success' , data : enquiry})
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
}

exports.getEnquiryById = async ( req , res ) => {
    try {
        const enquiry = await Enquiry.findById(req.params.id);

        if(!enquiry)  return res.status(400).json({ message :'Enquiry not Found'});
        res.status(200).json(enquiry);
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });

    }
}