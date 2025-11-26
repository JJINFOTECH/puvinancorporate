const mongoose = require('mongoose')


const ApplicationSchema = new mongoose.Schema({
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    name: String,
    email: String,
    phone: String,
    resumePath: String,
    appliedDate: { type: Date, default: Date.now },
    status : { 
        type : String,
        enum : ['pending','shortlisted','hired','rejected'],
        default : 'pending',
    } 
})


module.exports = mongoose.model('Application' , ApplicationSchema);