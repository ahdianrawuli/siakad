const {
  inquirySchoolService,
  getCurriculumService,
  updateCurriculumService,
  deleteCurriculumService,
  saveCurriculumService,
  inquiryClassService,
  getSubjectsService,
  saveSubjectService,
  deleteSubjectService,
  updateSubjectService,
  generateScheduleService,
  inquiryClassStudentsService,
  getSchedulesService,
  getReportCardListService,
  saveReportCardService,
  deleteReportCardService,
  updateReportCardService,
  inquirySyllabusService,
  updateSyllabusService,
  deleteSyllabusService,
  saveSyllabusService,
  getTeacherService,
  updateTeacherService,
  saveTeacherService,
  deleteTeacherService
} = require('../services/curriculumService');

const standardResponse = require('../models/responseModel');

exports.getCurriculum = async (req, res) => {
  try {
    const { page, limit } = req.body;
    const result = await getCurriculumService({
      page: page !== undefined ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined
    });

    if (result.pagination) {
      const { total, page: pageNum, limit: pageSize } = result.pagination;
      const totalPages = Math.ceil(total / pageSize);
      const currentPage = pageNum;
      res.json(
        standardResponse({
          data: result.data,
          pagination: {
            currentPage,
            totalPages,
            pageSize,
            totalRecords: total
          }
        })
      );
    } else {
      res.json(standardResponse(result));
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.updateCurriculum = async (req, res) => {
  const result = await updateCurriculumService(req);
  res.json(standardResponse(result));
};

exports.deleteCurriculum = async (req, res) => {
  const result = await deleteCurriculumService(req);
  res.json(standardResponse(result));
};

exports.saveCurriculum = async (req, res) => {
  const result = await saveCurriculumService(req);
  res.json(standardResponse(result));
};

exports.inquirySubject = async (req, res) => {
  try {
    const { page, limit, teacherDetails } = req.body;
    const result = await getSubjectsService({
      page: page !== undefined ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined,
      teacherDetails
    });

    if (result.pagination) {
      const { total, page: pageNum, limit: pageSize } = result.pagination;
      const totalPages = Math.ceil(total / pageSize);
      const currentPage = pageNum;
      res.json(
        standardResponse({
          data: result.data,
          pagination: {
            currentPage,
            totalPages,
            pageSize,
            totalRecords: total
          }
        })
      );
    } else {
      res.json(standardResponse(result));
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.updateSubject = async (req, res) => {
  try {
    const { subjectDetails } = req.body;
    const schedules = await updateSubjectService({ subjectDetails });
    res.json(standardResponse(schedules));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.deleteSubject = async (req, res) => {
  try {
    const { subjectDetails } = req.body;
    const schedules = await deleteSubjectService({ subjectDetails });
    res.json(standardResponse(schedules));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.saveSubject = async (req, res) => {
  try {
    const { subjectDetails } = req.body;
    const schedules = await saveSubjectService({ subjectDetails });
    res.json(standardResponse(schedules));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.inquirySchool = async (req, res) => {
  try {
    const { schoolId, page, limit } = req.body;
    const result = await inquirySchoolService({
      schoolId,
      page: page !== undefined ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined
    });

    if (result.pagination) {
      const { total, page: pageNum, limit: pageSize } = result.pagination;
      const totalPages = Math.ceil(total / pageSize);
      const currentPage = pageNum;
      res.json(
        standardResponse({
          data: result.data,
          pagination: {
            currentPage,
            totalPages,
            pageSize,
            totalRecords: total
          }
        })
      );
    } else {
      res.json(standardResponse(result));
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.inquiryClass = async (req, res) => {
  try {
    const { schoolId, grade, page, limit } = req.body;
    const result = await inquiryClassService({
      schoolId,
      grade,
      page: page !== undefined ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined
    });

    if (result.pagination) {
      const { total, page: pageNum, limit: pageSize } = result.pagination;
      const totalPages = Math.ceil(total / pageSize);
      const currentPage = pageNum;
      res.json(
        standardResponse({
          data: result.data,
          pagination: {
            currentPage,
            totalPages,
            pageSize,
            totalRecords: total
          }
        })
      );
    } else {
      res.json(standardResponse(result));
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.inquiryClassStudent = async (req, res) => {
  try {
    const { classId, page, limit } = req.body;
    const result = await inquiryClassStudentsService({
      classId,
      page: page !== undefined ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined
    });

    if (result.pagination) {
      const { total, page: pageNum, limit: pageSize } = result.pagination;
      const totalPages = Math.ceil(total / pageSize);
      const currentPage = pageNum;
      res.json(
        standardResponse({
          data: result.data,
          pagination: {
            currentPage,
            totalPages,
            pageSize,
            totalRecords: total
          }
        })
      );
    } else {
      res.json(standardResponse(result));
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.inquirySchedule = async (req, res) => {
  try {
    const { schoolId, page, limit } = req.body;
    if (!schoolId) {
      return res
        .status(400)
        .json({ error: 'Missing required query params' });
    }
    const result = await getSchedulesService({
      ...req.body,
      page: page !== undefined ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined
    });

    if (result.pagination) {
      const { total, page: pageNum, limit: pageSize } = result.pagination;
      const totalPages = Math.ceil(total / pageSize);
      const currentPage = pageNum;
      res.json(
        standardResponse({
          data: result.data,
          pagination: {
            currentPage,
            totalPages,
            pageSize,
            totalRecords: total
          }
        })
      );
    } else {
      res.json(standardResponse(result));
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.inquiryReportCard = async (req, res) => {
  try {
    const { userId, classId, page, limit } = req.body;
    const result = await getReportCardListService({
      userId,
      classId,
      page: page !== undefined ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined
    });

    if (result.pagination) {
      const { total, page: page, limit: pageSize } = result.pagination;
      const totalPages = Math.ceil(total / pageSize);
      const currentPage = page;
      res.json(
        standardResponse({
          data: result.data,
          pagination: {
            currentPage,
            totalPages,
            pageSize,
            totalRecords: total
          }
        })
      );
    } else {
      res.json(standardResponse(result));
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.updateReportCard = async (req, res) => {
  try {
    const data = req.body;
    const result = await updateReportCardService(data);
    res.json(standardResponse(result));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.deleteReportCard = async (req, res) => {
  try {
    const data = req.body;
    const result = await deleteReportCardService(data);
    res.json(standardResponse(result));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.saveReportCard = async (req, res) => {
  try {
    const data = req.body;
    const result = await saveReportCardService(data);
    res.json(standardResponse(result));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.inquirySyllabus = async (req, res) => {
  try {
    const { schoolId, page, limit } = req.body;
    if (!schoolId) {
      return res
        .status(400)
        .json({ error: 'Missing required query params' });
    }
    const result = await inquirySyllabusService({
      ...req.body,
      page: page !== undefined ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined
    });

    if (result.pagination) {
      const { total, page: pageNum, limit: pageSize } = result.pagination;
      const totalPages = Math.ceil(total / pageSize);
      const currentPage = pageNum;
      res.json(
        standardResponse({
          data: result.data,
          pagination: {
            currentPage,
            totalPages,
            pageSize,
            totalRecords: total
          }
        })
      );
    } else {
      res.json(standardResponse(result));
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.updateSyllabus = async (req, res) => {
  try {
    const syllabus = await updateSyllabusService(req.body);
    res.json(standardResponse(syllabus));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.deleteSyllabus = async (req, res) => {
  try {
    const syllabus = await deleteSyllabusService(req.body);
    res.json(standardResponse(syllabus));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.saveSyllabus = async (req, res) => {
  try {
    const syllabus = await saveSyllabusService(req.body);
    res.json(standardResponse(syllabus));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.inquiryTeacher = async (req, res) => {
  try {
    const { teacherId, page, limit } = req.body;
    const result = await getTeacherService({
      teacherId,
      page: page !== undefined ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined
    });

    if (result.pagination) {
      const { total, page: pageNum, limit: pageSize } = result.pagination;
      const totalPages = Math.ceil(total / pageSize);
      const currentPage = pageNum;
      res.json(
        standardResponse({
          data: result.data,
          pagination: {
            currentPage,
            totalPages,
            pageSize,
            totalRecords: total
          }
        })
      );
    } else {
      res.json(standardResponse(result));
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.updateTeacher = async (req, res) => {
  try {
    const { teacherDetails } = req.body;
    const schedules = await updateTeacherService({ teacherDetails });
    res.json(standardResponse(schedules));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.deleteTeacher = async (req, res) => {
  try {
    const { teacherIds } = req.body;
    const schedules = await deleteTeacherService({ teacherIds });
    res.json(standardResponse(schedules));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.saveTeacher = async (req, res) => {
  try {
    const { teacherDetails } = req.body;
    const teachers = await saveTeacherService({ teacherDetails });
    res.json(standardResponse(teachers));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};

exports.generateSchedule = async (req, res) => {
  try {
    const { schoolId, academicYear, grade } = req.body;
    if (!schoolId || !academicYear || !grade) {
      return res
        .status(400)
        .json({ error: 'Missing required query params: schoolId, academicYear, grade' });
    }
    const schedules = await generateScheduleService({ schoolId, academicYear, grade });
    res.json(standardResponse(schedules));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
};