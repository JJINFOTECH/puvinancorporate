const Job = require('../models/Job');


exports.addJob = async ( req , res ) => {
    try {
        const newJob = await Job.create(req.body)
        res.status(201).json({ status: 'success', data: newJob });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
}


exports.getJob = async ( req , res ) => {
    try {
        const jobs = await Job.find( { isActive : true })
        res.json({status :'success' , data : jobs})
    } catch (error) {
       res.status(500).json({ status: 'error', message: error.message });

    }
}


exports.getJobById = async( req, res ) => {
    try {
        const job = await Job.findById(req.params.id);
        if(!job) return res.status(400).json({ message : "No Job Found"});
        res.status(200).json(job);
    } catch (error) {
        res.status(500).json({ message : error.message})
    }
}


exports.updateJob = async ( req , res ) => {
    try {
        const job = await Job.findByIdAndUpdate(req.params.id , req.body ,{ new : true});
        if(!job) return res.status(400).json({ message : "No Job found"});
        res.status(200).json({message : "Job Updated Succesfully" , job });
    } catch (error) {
        res.status(500).json({ message : error.message})
    }
}


exports.deleteJob = async ( req , res ) => {
    try {
        const job = await Job.findByIdAndDelete(req.params.id)
        if(!job) return res.status(400).json({ message : "Job Not Found"});
        res.status(200).json({ message : "Job Deleted Succesfully"})
    } catch (error) {
        res.status(500).json({ message : error.message})
    }
}


