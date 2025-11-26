const mongoose = require('mongoose');


const JobSchema = new mongoose.Schema({
    title : { type : String , required : true},
    description : { type : String , required : true},
    location : String,
    department : String,
    requirements : [String],
    experience : String,
    salary : String,
    workingHours : String,
    workingDays : String,
    postedDate : { type : Date , default : Date.now},
    isActive : { type : Boolean , default : true}
})


module.exports = mongoose.model('Job' , JobSchema);