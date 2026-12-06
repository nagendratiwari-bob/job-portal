const { application } = require('express');
const mongoose = require('mongoose');


const applicationSchema = new mongoose.Schema(
    {
        user: {
           type: mongoose.Schema.Types.ObjectId,
            ref:"user",
            required:true,
        },

        job: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "job",
            required: true
        },

        status: {
            type:String,
            enum: ["Pending", "accept", "reject"],
            default: "Pending",
        },
    },
    {
        timestamps: true
    }
);

    applicationSchema.index(
        {user: 1, job: 1},
        {unique: true}
    );

    const applicationModel = mongoose.model("application",applicationSchema);


    module.exports = applicationModel;