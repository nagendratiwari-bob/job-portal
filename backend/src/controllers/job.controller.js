const jobModel = require('../models/job.model');
const authMiddleware = require('../middlewares/auth.middleware');
const jwt = require('jsonwebtoken');
const uploadFile = require('../services/storage.service')




async function createJob(req, res){

    try{

const file = req.file;

const result = await uploadFile(file.buffer);

const {companyName, location, brandLogo, pay, tag1, tag2, post} = req.body;

const job = await jobModel.create({
    companyName,
    brandLogo: result.url,
    location,
    pay,
    post,
    tag1,
    tag2,

    postedBy: req.user.id
});
 
    return res.status(201).json({
        message:"Job created successfully",
        job:{
            companyName,
            brandLogo: result.url,
            location,
            pay,
            post,
            tag1,
            tag2,
            postedBy: req.user.id,
        },
    
    })

    }  catch (err) {
    console.log(err)
    return res.status(401).json({message:"Unauthorized2"})
    
}


}

async function getAllJob(req, res){
    try{

        const job = await jobModel.find()

        return res.status(200).json({
            message:"job fetched successfully", 
            job:job
        }) 
    }
     catch{error}{
        return res.status(500).json({message:"Could not get jobs"})
     }
}

async function getJobById(req, res){
    try{

       const jobs = await jobModel.findById(req.params.id)
     
       if(!jobs){
        return res.status(404).json({message:"Job not found"})
       }

          return res.status(200).json({message:"job found successfully", job:jobs})      
}
    catch(error){
        return res.status(500).json({message:"Invalid job ID"})
    }
};

async function updateJob(req, res){
    try{
    
    const {companyName, brandLogo, location, pay, post, tag1, tag2} = req.body;

    const job = await jobModel.findById(req.params.id)

    if(!job){
        return res.status(404).json({message:"job not found"})
    }

    job.companyName = companyName ?? job.companyName;
    job.brandLogo = brandLogo ?? job.brandLogo;
    job.location = location ?? job.location;
    job.pay = pay ?? job.pay;
    job.post = post ?? job.post;
    job.tag1 = tag1 ?? job.tag1;
    job.tag2 = tag2 ?? job.tag2;

    await job.save();

    return res.status(200).json({message:"Job updated", job:job})
}
catch(error){
     return res.status(500).json({message:"Could not Update job"})
}
}

async function deleteJob(req, res){
    try{

    const job = await jobModel.findById(req.params.id);

    if(!job){
        return res.status(404).json({message:"Job not found"})
    }

     await jobModel.findByIdAndDelete(req.params.id)
    return res.status(200).json({message:"job deleted successfully", job:job})
}
    catch(error){
        return res.status(500).json({message:"cOuld not Delete job"})
    }
}


module.exports = {createJob, getAllJob, getJobById, updateJob, deleteJob}