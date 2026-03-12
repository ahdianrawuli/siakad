const {
    getAbsences,
    submitAbsences,
  } = require('../services/absenceService');
  
  const standardResponse = require('../models/responseModel');

  exports.getAbsences = async (req, res) => {
    const result = await getAbsences(req.body);
    res.json(standardResponse(result));
  };

  exports.submitAbsences = async (req, res) => {
   try {
      const { schoolId, teacherId, grade, className, subjectCode, absences } = req.body;
      if (!schoolId || !teacherId || !grade || !className || !subjectCode || !absences) {
        return res
          .status(400)
          .json({ error: 'Missing required query params' });
      }
      const submit = await submitAbsences({ req });
      res.json(standardResponse(submit));
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message || 'Internal server error' });
    }
  };


   