const applicationModel = require('../models/application.model');
const jobModel = require('../models/job.model');



async function applyForJob(req, res){
    
    try{
        const userId = req.user.id;
        const jobId = req.params.id;

        const job = await jobModel.findById(jobId);

        if(!job){
            return res.status(400).json({message:"could not find job"})
        }

        const alreadyApplied = await applicationModel.findOne({user: userId, job: jobId})

        if(alreadyApplied){
            return res.status(400).json({message:"Already Applied for this job"})
        }

        const application = await applicationModel.create(
            {
                user: userId,
                job: jobId,
            }
        )
        return res.status(201).json({message:"Job application submitted successfully"},application)
    }
    catch(error){
        return res.status(500).json({message:"could not apply for job", error: error.message})
    }
}

async function allAppliedJob(req, res){
    try{

        const applications = await applicationModel.find({user:req.user.id}).populate('job').sort({createdAt: -1 })
        return res.status(200).json(applications)
} 
     catch(error){
        return res.status(500).json({message:"Colud not get your applications"})
     }
}

async function getAllApplication(req, res){
    try{
        
        const applications = await applicationModel.find().populate("user", "username email").populate('job')
        return res.status(200).json(applications)
}
     catch(error){
        return res.status(500).json({message:"Could not get applications"})
     }
}

async function updateStatus(req, res){

      try{

        const {status} = req.body;

        if(!["Pending", "Accepted", "Rejected"].includes(status)){
            return res.status(400).json({message:"invalid application"});
        }

        const application = await applicationModel.findByIdAndUpdate(req.params.id, {status}, {new: true})

        if(!application){
            return res.status(404).json({message:"Application not found"})
        }
        
        return res.status(200).json({message:"status updated successfully", application})
    }

    catch(error){
        
        return res.status(400).json({message:"could not update application", error: error.message})
    }
}

async function withdrawApplication(req, res) {
  try {
    const userId = req.user.id;
    const jobId = req.params.id;

    const deleted = await applicationModel.findOneAndDelete({
      user: userId,
      job: jobId,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Application not found" });
    }

    return res.status(200).json({ message: "Application withdrawn successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Could not withdraw application", error: error.message });
  }
}


  module.exports = {applyForJob, allAppliedJob, getAllApplication, updateStatus, withdrawApplication}

