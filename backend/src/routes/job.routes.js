const express = require('express');
const jobController = require('../controllers/job.controller');
const authMiddleware = require('../middlewares/auth.middleware')
const multer = require('multer')





const router = express.Router();

const upload = multer({storage: multer.memoryStorage() })


router.post('/job', authMiddleware.adminOnly, upload.single("brandLogo"), jobController.createJob);

router.get('/', jobController.getAllJob);

router.get('/:id', jobController.getJobById);

router.patch('/update/:id', authMiddleware.adminOnly, jobController.updateJob);

router.delete('/delete/:id', authMiddleware.adminOnly, jobController.deleteJob);

module.exports = router;