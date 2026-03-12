const express = require('express');
const router = express.Router();
const absenceController = require('../controllers/absenceController');

router.get('/absence/list', absenceController.getAbsences);
router.post('/submit/absence', absenceController.submitAbsences);

module.exports = router;