const express = require('express');
const applicationController = require('../controllers/application.controller');
const authMiddleWare = require('../middlewares/auth.middleware')


const router = express.Router();


router.post("/apply/:id",authMiddleWare.authUser, applicationController.applyForJob);
router.get('/applied', authMiddleWare.authUser, applicationController.allAppliedJob)
router.get('/allApplication',authMiddleWare.adminOnly, applicationController.getAllApplication);
router.patch('/updateStatus/:id', authMiddleWare.adminOnly, applicationController.updateStatus)
router.delete('/withdraw/:id', authMiddleWare.authUser, applicationController.withdrawApplication)

module.exports = router