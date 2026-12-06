const mongoose = require('mongoose');



const jobSchema = new mongoose.Schema({
    
    brandLogo:{
        type: String,
        default:""
    },

    companyName:{
        type: String,
        required: true
    },

    location:{
        type: String,
        required: true
    },

    pay:{
        type: String,
        required: true
    },

    tag1:{
        type: String,
        default:"Full Time"
    },

    tag2:{
        type: String,
        default: "Junior level"
    },

    post:{
        type: String,
        required: true 
    },

    datePosted:{
        type: String,
        default:"Just Now"
    },

    postedBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }
},
   {
    timestamps: true,
})


const jobModel = mongoose.model("job", jobSchema)


  module.exports = jobModel;