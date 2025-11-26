const Application = require('../models/Application');

exports.applyForJob = async (req, res) => {
    try {
        const { name, email, phone, jobId } = req.body;

        if (!req.file) {
            return res.status(400).json({ message: 'Resume file is required' });
        }

        const resumePath = req.file.path;

        const application = new Application({
            name,
            email,
            phone,
            jobId,
            resumePath
        });

        await application.save();
        res.status(201).json({
            message: 'Application submitted successfully',
            application
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getApplication = async ( req , res ) => {
    try {
        const applicaton = await Application.find().populate('jobId');
        res.json({status :'success' , data : applicaton})
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.updateApplicationStatus = async (req , res ) => {
    try {
        const { id } = req.params ; 
        const { status } = req.body ;

        const allowedStatuses = ['pending' , 'shortlisted' , 'hired' ,'rejected'];

        if(!allowedStatuses.includes(status)) {
            return res.status(400).json({ message : "Invalid Status Value"});
        }

        const application = await Application.findByIdAndUpdate(id , { status } , { new : true})

        if(!application) {
             return res.status(400).json({ message : "Application Not Found"})
        }

        res.status(200).json({ message : `Application Status updated to ${status}` , application})
    } catch (error) {
        res.status(500).json({ message : error.message})
    }
}


exports.deleteApplication = async ( req , res ) => {
    try {
        const application = await  Application.findByIdAndDelete(req.params.id);
        if(!application){
            return res.status(400).json({ message : "Application Not Found"})
        }
        return res.status(200).json( { message : "Application Deleted Succesfully"})
    } catch (error) {
        res.status(500).json({ message : error.message})
    }
}

exports.getApplicationById = async ( req , res ) => {
    try {
        const application = (await Application.findById(req.params.id).populate('jobId' , 'title'));
        // const JobPost = application.jobId;

        if(!application) return res.status(400).json({ message : 'Application Not Found'});
        res.status(200).json(application);
    } catch (error) {
        res.status(500).json({ message : error.message})
    }
}
