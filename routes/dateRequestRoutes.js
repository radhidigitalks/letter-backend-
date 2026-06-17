const express = require('express');
const router = express.Router();
const dateRequestController = require('../controllers/dateRequestController');
const upload = require('../config/multer');

// Public route - create date request
router.post('/', upload.single('image'), dateRequestController.createDateRequest);

// Admin routes
router.get('/admin/date-requests', dateRequestController.getAllDateRequests);
router.get('/admin/date-requests/:id', dateRequestController.getDateRequestById);
router.patch('/admin/date-requests/:id', dateRequestController.updateDateRequestStatus);
router.delete('/admin/date-requests/:id', dateRequestController.deleteDateRequest);

module.exports = router;
