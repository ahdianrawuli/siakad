const express = require('express');
const router = express.Router();
const curriculumController = require('../controllers/curriculumController');

router.post('/curriculum/list', curriculumController.getCurriculum);
router.put('/curriculum/update', curriculumController.updateCurriculum);
router.delete('/curriculum/delete', curriculumController.deleteCurriculum);
router.post('/curriculum/save', curriculumController.saveCurriculum);

router.post('/subject/list', curriculumController.inquirySubject);  
router.put('/subject/update', curriculumController.updateSubject); 
router.delete('/subject/delete', curriculumController.deleteSubject); 
router.post('/subject/save', curriculumController.saveSubject);

router.post('/school/list', curriculumController.inquirySchool); 
// router.post('/school/update', curriculumController.updateSchool); 
// router.delete('/school/delete', curriculumController.deleteSchool);
// router.post('/school/save', curriculumController.saveSchool); 

router.post('/class/list', curriculumController.inquiryClass);
// router.post('/class/update', curriculumController.updateClass);
// router.delete('/class/delete', curriculumController.deleteClass);
// router.post('/class/save', curriculumController.saveClass);

router.post('/class/student/list', curriculumController.inquiryClassStudent);
// router.post('/class/student/update', curriculumController.updateClassStudent);
// router.delete('/class/student/delete', curriculumController.deleteClassStudent);
// router.post('/class/student/save', curriculumController.saveClassStudent);

router.post('/schedule/list', curriculumController.inquirySchedule);
// router.post('/schedule/update', curriculumController.updateSchedule);
// router.delete('/schedule/delete', curriculumController.deleteSchedule);
// router.post('/schedule/save', curriculumController.saveSchedule);

router.post('/report-card/list', curriculumController.inquiryReportCard);
router.put('/report-card/update', curriculumController.updateReportCard);
router.delete('/report-card/delete', curriculumController.deleteReportCard);
router.post('/report-card/save', curriculumController.saveReportCard);

router.post('/syllabus/list', curriculumController.inquirySyllabus);
router.put('/syllabus/update', curriculumController.updateSyllabus);
router.delete('/syllabus/delete', curriculumController.deleteSyllabus);
router.post('/syllabus/save', curriculumController.saveSyllabus);

router.post('/teacher/list', curriculumController.inquiryTeacher); 
router.put('/teacher/update', curriculumController.updateTeacher); 
router.delete('/teacher/delete', curriculumController.deleteTeacher); 
router.post('/teacher/save', curriculumController.saveTeacher);

router.post('/generate-schedules', curriculumController.generateSchedule);
module.exports = router;