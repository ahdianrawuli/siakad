const pool = require('../config/db');
const CurriculumResponse = require('../models/curriculumModel');
const SchoolProfileResponse = require('../models/schoolModel');
const ClassStudentModelResponse = require('../models/classStudentModel');
const SubjectModel = require('../models/subjetctModel');
const TeacherModel = require('../models/teacherModel');
const ClassModelResponse = require('../models/classModel');
const { BaseException } = require('../utils/BaseException');
const { v4: uuidv4 } = require('uuid');
const SchoolScheduledResponse = require('../models/scheduleModel')
const ReportCardResponse = require('../models/reportCardModel');
const SyllabusResponse = require('../models/syllabusModel');
const CriteriaBuilder = require('../utils/CriteriaBuilder');

exports.inquirySchoolService = async ({ schoolId, page, limit } = {}) => {
  let baseQuery = `SELECT ssm.school_id, ssm.school_name, ssm.address, ssm.postal_code, ssm.province,
       ssm.city, ssm.district, ssm.village, ssm.npsn
      FROM school.school_mast ssm`;

  const conditions = [];
  const params = [];

  if (schoolId && !isBlank(schoolId)) {
    conditions.push(`ssm.school_id = $${params.length + 1}`);
    params.push(schoolId);
  }

  let query = baseQuery;
  if (conditions.length > 0) {
    query += ` WHERE ${conditions.join(' AND ')}`;
  }

  if (page && limit) {
    const pageInt = parseInt(page, 10);
    const limitInt = parseInt(limit, 10);
    const offset = (pageInt - 1) * limitInt;

    const countQuery = `SELECT COUNT(1) FROM school.school_mast ssm ${conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''}`;
    const totalRes = await pool.query(countQuery, params);
    const total = parseInt(totalRes.rows[0].count, 10);

    const paginatedQuery = `${query} LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    const result = await pool.query(paginatedQuery, [...params, limitInt, offset]);

    return {
      data: result.rows.map(row => new SchoolProfileResponse(row)),
      pagination: { total, page: pageInt, limit: limitInt }
    };
  }

  const result = await pool.query(query, params);
  return { data: result.rows.map(row => new SchoolProfileResponse(row)) };
};

exports.inquiryClassService = async ({ schoolId, grade, page, limit } = {}) => {
  let baseQuery = `SELECT * FROM school.class_mast`;
  const conditions = [];
  const params = [];
  if (schoolId && !isBlank(schoolId)) {
    conditions.push(`school_id = $${params.length + 1}`);
    params.push(schoolId);
  }
  if (grade && !isBlank(grade)) {
    conditions.push(`class_grade = $${params.length + 1}`);
    params.push(grade);
  }

  let query = baseQuery;
  if (conditions.length > 0) {
    query += ` WHERE ${conditions.join(' AND ')}`;
  }

  if (page && limit) {
    const pageInt = parseInt(page, 10);
    const limitInt = parseInt(limit, 10);
    const offset = (pageInt - 1) * limitInt;

    const countQuery = `SELECT COUNT(1) FROM school.class_mast ${conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''}`;
    const totalRes = await pool.query(countQuery, params);
    const total = parseInt(totalRes.rows[0].count, 10);

    const paginatedQuery = `${query} LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    const result = await pool.query(paginatedQuery, [...params, limitInt, offset]);

    return {
      data: result.rows.map(row => new ClassModelResponse(row)),
      pagination: { total, page: pageInt, limit: limitInt }
    };
  }

  const result = await pool.query(query, params);
  return { data: result.rows.map(row => new ClassModelResponse(row)) };
};

exports.inquiryClassStudentsService = async ({ classId, page, limit } = {}) => {
  let baseQuery = `SELECT id,
    user_id,
    class_id,
    status,
    created_at,
    created_by FROM school.student_class_mast`;
  const conditions = [];
  const params = [];
  if (classId && !isBlank(classId)) {
    conditions.push(`class_id = $${params.length + 1}`);
    params.push(classId);
  }

  let query = baseQuery;
  if (conditions.length > 0) {
    query += ` WHERE ${conditions.join(' AND ')}`;
  }

  if (page && limit) {
    const pageInt = parseInt(page, 10);
    const limitInt = parseInt(limit, 10);
    const offset = (pageInt - 1) * limitInt;

    const countQuery = `SELECT COUNT(1) FROM school.student_class_mast ${conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''}`;
    const totalRes = await pool.query(countQuery, params);
    const total = parseInt(totalRes.rows[0].count, 10);

    const paginatedQuery = `${query} LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    const result = await pool.query(paginatedQuery, [...params, limitInt, offset]);

    return {
      data: result.rows.map(row => new ClassStudentModelResponse(row)),
      pagination: { total, page: pageInt, limit: limitInt }
    };
  }

  const result = await pool.query(query, params);
  return { data: result.rows.map(row => new ClassStudentModelResponse(row)) };
};

exports.getCurriculumService = async ({ page, limit } = {}) => {
  const baseQuery = `
    SELECT 
      id,
      school_id,
      curriculum_code,
      curriculum_desc,
      grade,
      academic_year,
      curriculum_config,
      flag_active
    FROM curriculum.curriculum_config_mast
  `;

  if (page && limit) {
    const pageInt = parseInt(page, 10);
    const limitInt = parseInt(limit, 10);
    const offset = (pageInt - 1) * limitInt;

    const query = `${baseQuery} LIMIT $1 OFFSET $2`;
    const result = await pool.query(query, [limitInt, offset]);
    const totalRes = await pool.query(`SELECT COUNT(*) FROM curriculum.curriculum_config_mast`);
    const total = parseInt(totalRes.rows[0].count, 10);

    return {
      data: result.rows.map(row => new CurriculumResponse(row)),
      pagination: { total, page: pageInt, limit: limitInt }
    };
  }

  const result = await pool.query(baseQuery);
  return { data: result.rows.map(row => new CurriculumResponse(row)) };
};

exports.updateCurriculumService = async (req) => {
  const { schoolId, curriculumId, curriculumCode, curriculumDesc, grade, academicYear, curriculumConfig, flagActive } = req.body;
  if (!curriculumId) throw new BaseException("mandatory param not found", 400);

  if (schoolId) {
    await validateSchoolId(schoolId);
  }

  const builder = new CriteriaBuilder("curriculum.curriculum_config_mast", "update")
    .whereId("id", curriculumId)
    .set("school_id", schoolId)
    .set("curriculum_code", curriculumCode)
    .set("curriculum_desc", curriculumDesc)
    .set("grade", grade)
    .set("academic_year", academicYear)
    .set("curriculum_config", curriculumConfig ? JSON.stringify(curriculumConfig) : undefined)
    .set("flag_active", flagActive != null ? flagActive : true);

  const { sql, params } = builder.build();
  const result = await pool.query(sql, params);
  return { status: true, updated: result.rowCount };
};

exports.saveCurriculumService = async (req) => {
  const { schoolId, curriculumCode, curriculumDesc, grade, academicYear, curriculumConfig, flagActive } = req.body;
  await validateSchoolId(schoolId);

  const uniqueCheck = await pool.query(
    `SELECT 1 FROM curriculum.curriculum_config_mast
     WHERE school_id = $1 AND academic_year = $2 AND curriculum_code = $3
     LIMIT 1`,
    [schoolId, academicYear, curriculumCode]
  );

  if (uniqueCheck.rowCount > 0) {
    throw new BaseException("config already exist", 400);
  }

  const builder = new CriteriaBuilder("curriculum.curriculum_config_mast", "insert")
    .set("id", uuidv4())
    .set("school_id", schoolId)
    .set("curriculum_code", curriculumCode)
    .set("curriculum_desc", curriculumDesc)
    .set("grade", grade)
    .set("academic_year", academicYear)
    .set("curriculum_config", curriculumConfig ? JSON.stringify(curriculumConfig) : null)
    .set("flag_active", flagActive)
    .set("created_at", new Date());

  const { sql, params } = builder.build();
  const result = await pool.query(sql, params);
  return { status: true, inserted: result.rowCount };
};

exports.deleteCurriculumService = async (req) => {
  const { teacherIds } = req.body;

  if (!teacherIds || !Array.isArray(teacherIds) || teacherIds.length === 0) {
    throw new BaseException("invalid", 400);
  }

  const ids = teacherIds;
  const placeholders = ids.map((_, i) => `$${i + 1}`).join(",");
  const sql = `
    DELETE FROM curriculum.curriculum_config_mast
    WHERE id IN (${placeholders})
  `;
  const result = await pool.query(sql, ids);

  return { status: true, deleted: result.rowCount };
};

exports.getSubjectsService = async ({ page, limit } = {}) => {
  const baseQuery = 'SELECT id, subject_code, subject_desc, subject_category, subject_data, flag_active, created_at, created_by FROM curriculum.subject_mast';

  if (page && limit) {
    const pageInt = parseInt(page, 10);
    const limitInt = parseInt(limit, 10);
    const offset = (pageInt - 1) * limitInt;

    const query = `${baseQuery} LIMIT $1 OFFSET $2`;
    const result = await pool.query(query, [limitInt, offset]);
    const totalRes = await pool.query(`SELECT COUNT(1) FROM curriculum.subject_mast`);
    const total = parseInt(totalRes.rows[0].count, 10);

    return {
      data: result.rows.map(row => new SubjectModel(row)),
      pagination: { total, page: pageInt, limit: limitInt }
    };
  }

  const result = await pool.query(baseQuery);
  return { data: result.rows.map(row => new SubjectModel(row)) };
};

exports.updateSubjectService = async ({ subjectDetails }) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    let subjectResult = null;

    if (subjectDetails && !isBlank(JSON.stringify(subjectDetails))) {
      const { subjectId, subjectCode, subjectDesc, subjectCategory, subjectData, flagActive } = subjectDetails;
      const setClauses = [];
      const params = [];

      if (subjectCode !== undefined) {
        setClauses.push(`subject_code = $${params.length + 1}`);
        params.push(subjectCode);
      }
      if (subjectDesc !== undefined) {
        setClauses.push(`subject_desc = $${params.length + 1}`);
        params.push(subjectDesc);
      }
      if (subjectCategory !== undefined) {
        setClauses.push(`subject_category = $${params.length + 1}`);
        params.push(subjectCategory);
      }
      if (subjectData !== undefined) {
        setClauses.push(`subject_data = $${params.length + 1}`);
        params.push(JSON.stringify(subjectData));
      }
      if (flagActive !== undefined) {
        setClauses.push(`flag_active = $${params.length + 1}`);
        params.push(flagActive);
      }

      if (setClauses.length > 0) {
        params.push(subjectId);
        const sql = `
          UPDATE curriculum.subject_mast
          SET ${setClauses.join(', ')}
          WHERE id = $${params.length}
          RETURNING *`;
        subjectResult = await client.query(sql, params);
      }
    }

    await client.query('COMMIT');

    return {
      status: true,
      updated: {
        subject: subjectResult ? subjectResult.rowCount : 0
      }
    };
  } catch (err) {
    await client.query('ROLLBACK');
    return {
      status: false,
      message: err.detail
    };
  } finally {
    client.release();
  }
};

exports.deleteSubjectService = async ({ subjectDetails }) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    let subjectResult = null;

    if (subjectDetails && Array.isArray(subjectDetails.subjectIds) && subjectDetails.subjectIds.length > 0) {
      const placeholders = subjectDetails.subjectIds.map((_, i) => `$${i + 1}`).join(',');
      const sql = `
        DELETE FROM curriculum.subject_mast
        WHERE id IN (${placeholders})
      `;
      subjectResult = await client.query(sql, subjectDetails.subjectIds);
    }

    await client.query('COMMIT');

    return {
      status: true,
      deleted: {
        subject: subjectResult ? subjectResult.rowCount : 0
      }
    };
  } catch (err) {
    await client.query('ROLLBACK');
    return {
      status: false,
      message: err.detail || err.message
    };
  } finally {
    client.release();
  }
};

exports.saveSubjectService = async ({ subjectDetails }) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    let subjectResult = null;

    if (subjectDetails && !isBlank(JSON.stringify(subjectDetails))) {
      const { subjectCode, subjectDesc, subjectCategory, subjectData } = subjectDetails;
      subjectResult = await client.query(
        `INSERT INTO curriculum.subject_mast (id, subject_code, subject_desc, subject_category, subject_data)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [
          uuidv4(),
          subjectCode,
          subjectDesc,
          subjectCategory,
          JSON.stringify(subjectData || {})
        ]
      );
    }

    await client.query('COMMIT');

    return {
      status: true,
      inserted: {
        subject: subjectResult ? subjectResult.rowCount : 0
      }
    };
  } catch (err) {
    await client.query('ROLLBACK');
    return {
      status: false,
      message: err.detail
    };
  } finally {
    client.release();
  }
};

function isBlank(str) {
  return !str || /^\s*$/.test(str);
}

function timeStrToInt(t) {
  if (!t || typeof t !== 'string') return null;
  const [hh] = t.split(':').map(Number);
  if (Number.isNaN(hh)) return null;
  return hh;
}

async function validateSchoolId(school_id) {
  if (!school_id) {
    throw new BaseException("mandatory param is not found", 400);
  }

  const schoolCheck = await pool.query(
    `SELECT school_id FROM school.school_mast WHERE school_id = $1`,
    [school_id]
  );

  if (schoolCheck.rowCount === 0) {
    throw new BaseException("not found", 404);
  }

  return true;
}

exports.generateScheduleService = async ({ schoolId, academicYear, grade }) => {
  const existsRes = await pool.query(
    `SELECT 1 FROM school.school_scheduled
        WHERE school_id = $1 AND grade = $2 AND academic_year = $3
        LIMIT 1`,
    [schoolId, parseInt(grade, 10), academicYear]
  );
  if (existsRes.rowCount > 0) {
    return { status: false, rowsGenerated: [] };
  }

  const schoolOperationData = await pool.query(
    `SELECT config_json FROM commons.feature_config_mast WHERE config_code = 'OPERATION_SCHEDULE'`
  );
  const { operation, lunchBreak } = schoolOperationData.rows[0].config_json;

  const schoolConfig = await pool.query(
    `SELECT curriculum_config, curriculum_code FROM curriculum.curriculum_config_mast
         WHERE school_id = $1 AND grade = $2 AND academic_year = $3`,
    [schoolId, grade, academicYear]
  );
  if (!schoolConfig.rows.length) {
    throw new BaseException('No curriculum config found for this grade/year.', 404);
  }
  const { subjects: subjectRequirements, start: startCurriculumDate } = schoolConfig.rows[0].curriculum_config;

  const teachData = await pool.query(
    `SELECT user_id, full_name, subjects FROM curriculum.teacher_subject_mast 
         WHERE school_id = $1 AND grade = $2`,
    [schoolId, grade]
  );

  const classesResult = await pool.query(
    `SELECT id, class_name FROM school.class_mast WHERE school_id = $1 AND class_grade = $2`,
    [schoolId, grade]
  );
  const classes = classesResult.rows;
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  const teachersBySubject = {};
  const allTeachers = {};
  subjectRequirements.forEach(req => {
    teachersBySubject[req.code] = [];
  });
  teachData.rows.forEach(teacher => {
    allTeachers[teacher.user_id] = { id: teacher.user_id, name: teacher.full_name };

    const subjList = Array.isArray(teacher.subjects)
      ? teacher.subjects
      : (typeof teacher.subjects === 'string' ? JSON.parse(teacher.subjects) : []);

    subjList.forEach(subj => {
      if (teachersBySubject[subj]) {
        teachersBySubject[subj].push({ id: teacher.user_id, name: teacher.full_name });
      }
    });
  });

  const weeklyNeeds = {};
  classes.forEach(c => {
    weeklyNeeds[c.class_name] = {};
    subjectRequirements.forEach(req => {
      weeklyNeeds[c.class_name][req.code] = req.requiredHoursWeekly;
    });
  });

  const dailyTargets = {};
  classes.forEach(c => {
    dailyTargets[c.class_name] = {};
    subjectRequirements.forEach(req => {
      dailyTargets[c.class_name][req.code] = Math.ceil(req.requiredHoursWeekly / days.length);
    });
  });
  const remainingByClass = {};
  classes.forEach(c => {
    remainingByClass[c.class_name] = Object.values(weeklyNeeds[c.class_name]).reduce((a, b) => a + b, 0);
  });

  const finalSchedule = [];
  const opStartHour = parseInt(operation.start, 10);
  const opEndHour = parseInt(operation.end, 10);
  const lunchStartHour = parseInt(lunchBreak.start, 10);
  const lunchEndHour = parseInt(lunchBreak.end, 10);

  let hardStop = false;
  for (const day of days) {
    if (hardStop) break;
    const isLastDay = (day === days[days.length - 1]);
    const todaysHours = {};
    classes.forEach(c => {
      todaysHours[c.class_name] = {};
      subjectRequirements.forEach(req => {
        todaysHours[c.class_name][req.code] = 0;
      });
    });

    const teacherHoursToday = {};
    Object.keys(allTeachers).forEach(teacherId => teacherHoursToday[teacherId] = 0);

    for (let h = opStartHour; h < opEndHour; h++) {
      if (hardStop) break;
      if (h >= lunchStartHour && h < lunchEndHour) continue;

      const slotStart = `${String(h).padStart(2, '0')}:00`;
      const busyTeacherIdsThisSlot = new Set(
        finalSchedule.filter(s => s.day === day && s.start === slotStart).map(s => s.teacherId)
      );

      const shuffledClasses = [...classes].sort(() => Math.random() - 0.5);

      for (const aClass of shuffledClasses) {
        if (remainingByClass[aClass.class_name] === 0) continue; // this class is done for the week
        const isClassBusy = finalSchedule.some(s => s.day === day && s.start === slotStart && s.className === aClass.class_name);
        if (isClassBusy) continue;

        let lastSubjectForClass = null;
        if (h > opStartHour) {
          const prevSlotStart = `${String(h - 1).padStart(2, '0')}:00`;
          const prevSession = finalSchedule.find(s => s.className === aClass.class_name && s.day === day && s.start === prevSlotStart);
          if (prevSession) lastSubjectForClass = prevSession.subject;
        }

        const neededSubjects = Object.keys(weeklyNeeds[aClass.class_name])
          .filter(s => weeklyNeeds[aClass.class_name][s] > 0);

        let candidates = neededSubjects.filter(
          s => todaysHours[aClass.class_name][s] < dailyTargets[aClass.class_name][s]
        );
        if (candidates.length === 0) {
          if (!isLastDay) {
            continue;
          }
          candidates = neededSubjects;
        }

        if (lastSubjectForClass && candidates.some(s => s !== lastSubjectForClass)) {
          candidates = candidates.filter(s => s !== lastSubjectForClass);
        }

        candidates = [...candidates].sort(() => Math.random() - 0.5);

        const withTeachers = candidates
          .map(subjectCode => {
            const free = (teachersBySubject[subjectCode] || [])
              .filter(t => !busyTeacherIdsThisSlot.has(t.id));
            return { subjectCode, free };
          })
          .filter(x => x.free.length > 0);

        let bestChoice = null;

        if (withTeachers.length === 0) {
          if (!isLastDay) {
            continue;
          }
          for (const subjectCode of neededSubjects) {
            const free = (teachersBySubject[subjectCode] || [])
              .filter(t => !busyTeacherIdsThisSlot.has(t.id));
            if (free.length > 0) {
              const chosen = free.reduce((a, b) =>
                (teacherHoursToday[a.id] ?? 0) <= (teacherHoursToday[b.id] ?? 0) ? a : b
              );
              bestChoice = { subjectCode, availableTeacher: chosen };
              break;
            }
          }
        } else {
          let minLoad = Infinity;
          for (const item of withTeachers) {
            const chosen = item.free.reduce((a, b) =>
              (teacherHoursToday[a.id] ?? 0) <= (teacherHoursToday[b.id] ?? 0) ? a : b
            );
            const load = teacherHoursToday[chosen.id] ?? 0;
            if (load < minLoad) {
              minLoad = load;
              bestChoice = { subjectCode: item.subjectCode, availableTeacher: chosen };
            }
          }
        }

        if (bestChoice) {
          finalSchedule.push({
            grade: String(grade),
            className: aClass.class_name,
            termStart: startCurriculumDate,
            day: day,
            start: slotStart,
            end: `${String(h + 1).padStart(2, '0')}:00`,
            subject: bestChoice.subjectCode,
            teacherId: bestChoice.availableTeacher.id,
            teacherName: bestChoice.availableTeacher.name,
          });

          busyTeacherIdsThisSlot.add(bestChoice.availableTeacher.id);
          weeklyNeeds[aClass.class_name][bestChoice.subjectCode]--;
          todaysHours[aClass.class_name][bestChoice.subjectCode]++;
          teacherHoursToday[bestChoice.availableTeacher.id]++; // Track teacher's work
          remainingByClass[aClass.class_name]--;
          const allDone = Object.values(remainingByClass).every(v => v === 0);
          if (allDone) {
            hardStop = true;
            break; // break class loop; outer loops check hardStop
          }
        }
      }
    }
  }

  // ===== Persist to DB =====
  const client = await pool.connect();
  let perClassCounts = {};
  try {
    await client.query('BEGIN');

    // Build batched INSERT
    const rows = finalSchedule;
    if (!rows || rows.length === 0) {
      await client.query('ROLLBACK');
      return { status: false, rowsGenerated: [] };
    }

    const columns = [
      'id', 'school_id', 'grade', 'class_name', 'academic_year', 'term_start', 'term_end', 'subject_code', 'teacher_user_id', 'teacher_name', 'start_time', 'end_time', 'created_by'
    ];

    const values = [];
    const placeholders = [];

    rows.forEach((r, idx) => {
      const id = uuidv4();
      const startInt = timeStrToInt(r.start);
      const endInt = timeStrToInt(r.end);
      const pBase = idx * columns.length;
      placeholders.push(`(${columns.map((_, i) => `$${pBase + i + 1}`).join(',')})`);
      values.push(
        id,
        schoolId,
        parseInt(r.grade, 10),
        r.className,
        academicYear,
        r.termStart || null,
        null, // term_end not available from generator
        r.subject,
        r.teacherId,
        r.teacherName,
        startInt,
        endInt,
        'generated-by-system'
      );

      // Count per class for response
      perClassCounts[r.className] = (perClassCounts[r.className] || 0) + 1;
    });

    const insertSql = `INSERT INTO school.school_scheduled (${columns.join(',')}) VALUES ${placeholders.join(',')}`;
    await client.query(insertSql, values);
    await client.query('COMMIT');

    // Build minimal response: status + how many rows per class for this academic year
    const rowsGenerated = Object.entries(perClassCounts).map(([className, count]) => ({ className, academicYear, count }));
    return { status: true, rowsGenerated };
  } catch (e) {
    try { await client.query('ROLLBACK'); } catch (_) { }
    console.error('Failed to persist generated schedule:', e);
    return { status: false, rowsGenerated: [] };
  } finally {
    client.release();
  }
};

exports.getSchedulesService = async ({ schoolId, grade, className, studentId, teacherId, page, limit }) => {

  let baseQuery = `SELECT academic_year, class_name, grade, subject_code, start_time, end_time, term_start, term_end
    FROM school.school_scheduled`;

  const conditions = [];
  const params = [];

  //can be dynamically used to get more scheduled based on the studentts
  if (studentId || !isBlank(studentId)) {
    const studentClassRes = await pool.query(
      `SELECT class_name FROM school.student_class_mast WHERE student_id = $1`,
      [studentId]
    );
    if (studentClassRes.rows.length > 0) {
      className = studentClassRes.rows[0].class_name;
    }
  }

  if (teacherId || !isBlank(teacherId)) {
    conditions.push(`teacher_user_id = $${params.length + 1}`);
    params.push(teacherId);
  }

  if (schoolId || !isBlank(schoolId)) {
    conditions.push(`school_id = $${params.length + 1}`);
    params.push(schoolId);
  }
  if (grade || !isBlank(grade)) {
    conditions.push(`grade = $${params.length + 1}`);
    params.push(grade);
  }
  if (className || !isBlank(className)) {
    conditions.push(`class_name = $${params.length + 1}`);
    params.push(className);
  }

  let query = baseQuery;
  if (conditions.length > 0) query += ` WHERE ${conditions.join(' AND ')}`;

  if (page && limit) {
    const pageInt = parseInt(page, 10);
    const limitInt = parseInt(limit, 10);
    const offset = (pageInt - 1) * limitInt;

    const countQuery = `SELECT COUNT(1) FROM school.school_scheduled ${conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''}`;
    const totalRes = await pool.query(countQuery, params);
    const total = parseInt(totalRes.rows[0].count, 10);

    const paginatedQuery = `${query} LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    const result = await pool.query(paginatedQuery, [...params, limitInt, offset]);

    return {
      data: result.rows.map(row => new SchoolScheduledResponse(row)),
      pagination: { total, page: pageInt, limit: limitInt }
    };
  }

  const result = await pool.query(query, params);
  return { data: result.rows.map(row => new SchoolScheduledResponse(row)) };
};

exports.getReportCardListService = async ({ userId, classId, page, limit }) => {
  const params = [];
  let query = '';

  if (userId) {
    // Fetch report cards for specific user (with optional grade filter)
    query = `SELECT id, user_id, class_id, subject_code, subject_description, report_group, grade_group, subject_grade, subject_predicate, grade_description, additional_data, created_at, created_by, updated_at, updated_by
             FROM curriculum.report_card WHERE user_id = $1`;
    params.push(userId);

    if (classId) {
      query += ` AND class_id = $2`;
      params.push(classId);
    }

    const result = await pool.query(query, params);
    return result.rows.map(row => new ReportCardResponse(row));
  }

  const baseQuery = `SELECT id, user_id, class_id, subject_code, subject_description, report_group, grade_group, subject_grade, subject_predicate, grade_description, additional_data, created_at, created_by, updated_at, updated_by
                     FROM curriculum.report_card ORDER BY created_at DESC`;

  if (page && limit) {
    const pageInt = parseInt(page, 10);
    const limitInt = parseInt(limit, 10);
    const offset = (pageInt - 1) * limitInt;

    query = `${baseQuery} LIMIT $1 OFFSET $2`;
    const result = await pool.query(query, [limitInt, offset]);
    const totalRes = await pool.query(`SELECT COUNT(*) FROM curriculum.report_card`);
    const total = parseInt(totalRes.rows[0].count, 10);

    return {
      data: result.rows.map(row => new ReportCardResponse(row)),
      pagination: { total, page: pageInt, limit: limitInt }
    };
  }

  // Return all data if pagination not provided
  const result = await pool.query(baseQuery);
  return { data: result.rows.map(row => new ReportCardResponse(row)) };
};

exports.updateReportCardService = async (data) => {
  const { id, subjectGrade, updatedBy } = data;
  const query = `
    UPDATE curriculum.report_card
    SET subject_grade = $1, updated_by = $2, updated_at = NOW()
    WHERE id = $3
    RETURNING *;
  `;
  const values = [subjectGrade, updatedBy, id];
  const result = await pool.query(query, values);
  return new ReportCardResponse(result.rows[0]);
};

exports.deleteReportCardService = async ({ reportIds }) => {
  if (!reportIds || !Array.isArray(reportIds) || reportIds.length === 0) {
    throw new BaseException("reportIds must be a non-empty array", 400);
  }

  const placeholders = reportIds.map((_, i) => `$${i + 1}`).join(",");
  const sql = `
    DELETE FROM curriculum.report_card
    WHERE id IN (${placeholders})
  `;

  const result = await pool.query(sql, reportIds);

  return {
    status: true,
    deleted: result.rowCount
  };
};

exports.saveReportCardService = async (data) => {
  const { id, userId, classId, subjectCode, subjectDescription, reportGroup, gradeGroup, subjectGrade, subjectPredicate, gradeDescription, createdBy } = data;
  const query = `
    INSERT INTO curriculum.report_card (id, user_id, class_id, subject_code, subject_description, report_group, grade_group, subject_grade, subject_predicate, grade_description, created_at, created_by)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW(), $11)
    RETURNING *;
  `;
  const values = [id || uuidv4(), userId, classId, subjectCode, subjectDescription, reportGroup, gradeGroup, subjectGrade, subjectPredicate, gradeDescription, createdBy];
  const result = await pool.query(query, values);
  return new ReportCardResponse(result.rows[0]);
};

exports.inquirySyllabusService = async (data) => {
  const { schoolId, academicYear, grade, page, limit } = data;

  const builder = new CriteriaBuilder("curriculum.syllabus_mast", "select")
    .select(["school_id", "academic_year", "class_grade", "*"])
    .where("school_id", schoolId)
    .where("academic_year", academicYear)
    .where("class_grade", grade)
    .orderBy("version", "DESC");

  if (page && limit) {
    const pageInt = parseInt(page, 10);
    const limitInt = parseInt(limit, 10);
    const offset = (pageInt - 1) * limitInt;

    // Use a separate builder or raw query to get count
    const countBuilder = new CriteriaBuilder("curriculum.syllabus_mast", "select")
      .select(["COUNT(1)"])
      .where("school_id", schoolId)
      .where("academic_year", academicYear)
      .where("class_grade", grade);

    const { sql: countSql, params: countParams } = countBuilder.build();
    const totalRes = await pool.query(countSql, countParams);
    const total = parseInt(totalRes.rows[0].count, 10);

    builder.limit(limitInt).offset(offset);
    const { sql, params } = builder.build();
    const result = await pool.query(sql, params);

    return {
      data: result.rows.map(row => new SyllabusResponse(row)),
      pagination: { total, page: pageInt, limit: limitInt }
    };
  }

  const { sql, params } = builder.build();
  const result = await pool.query(sql, params);
  return { data: result.rows.map(row => new SyllabusResponse(row)) };
};

exports.updateSyllabusService = async (data) => {
  const { syllabusId, schoolId, classGrade, academicYear, syllabusData, version, isActive } = data;

  if (!syllabusId) {
    throw new BaseException("mandatory param not found", 400);
  }

  if (schoolId) {
    await validateSchoolId(schoolId);
  }

  const builder = new CriteriaBuilder("curriculum.syllabus_mast", "update")
    .whereId("id", syllabusId)
    .set("school_id", schoolId)
    .set("class_grade", classGrade)
    .set("academic_year", academicYear)
    .set("syllabus_data", syllabusData ? JSON.stringify(syllabusData) : undefined)
    .set("version", version)
    .set("is_active", isActive)
    .set("updated_at", new Date());

  const { sql, params } = builder.build();
  const result = await pool.query(sql, params);

  return {
    status: true,
    updated: result.rowCount,
  };
};

exports.deleteSyllabusService = async ({ syllabusIds }) => {
  if (!syllabusIds || !Array.isArray(syllabusIds) || syllabusIds.length === 0) {
    throw new BaseException("syllabusIds must be a non-empty array", 400);
  }

  const placeholders = syllabusIds.map((_, i) => `$${i + 1}`).join(",");
  const sql = `
    DELETE FROM curriculum.syllabus_mast
    WHERE id IN (${placeholders});
  `;
  const result = await pool.query(sql, syllabusIds);

  return {
    status: true,
    deleted: result.rowCount
  };
};

exports.saveSyllabusService = async (data) => {
  const syllabusDetails = data;
  const { school_id, class_grade, academic_year, syllabus_data, version, is_active } = syllabusDetails;

  await validateSchoolId(school_id);

  const builder = new CriteriaBuilder("curriculum.syllabus_mast", "insert")
    .set("id", uuidv4())
    .set("school_id", school_id)
    .set("class_grade", class_grade)
    .set("academic_year", academic_year)
    .set("syllabus_data", syllabus_data ? JSON.stringify(syllabus_data) : {})
    .set("version", version)
    .set("is_active", is_active)
    .set("created_at", new Date())
    .set("updated_at", new Date());

  const { sql, params } = builder.build();
  const result = await pool.query(sql, params);

  return {
    status: true,
    inserted: result.rowCount,
    data: result.rows
  };
};

exports.getTeacherService = async ({ teacherId, page, limit } = {}) => {
  const builder = new CriteriaBuilder("school.teacher_user_mast", "select")
    .select([
      "id",
      "user_id",
      "school_id",
      "full_name",
      "address",
      "teacher_capacity",
      "birth_date",
      "birth_place",
      "education_level",
      "email",
      "employment_status",
      "end_date",
      "join_date",
      "major",
      "marital_status",
      "nik",
      "nuptk",
      "phone",
      "religion",
      "status",
      "gender",
      "nip",
      "education_name",
      "picture"
    ]);

  if (teacherId) {
    builder.where("user_id", teacherId);
  }

  if (page && limit) {
    const pageInt = parseInt(page, 10);
    const limitInt = parseInt(limit, 10);
    const offset = (pageInt - 1) * limitInt;

    const countBuilder = new CriteriaBuilder("school.teacher_user_mast", "select")
      .select(["COUNT(1)"]);

    if (teacherId) {
      countBuilder.where("user_id", teacherId);
    }

    const { sql: countSql, params: countParams } = countBuilder.build();
    const totalRes = await pool.query(countSql, countParams);
    const total = parseInt(totalRes.rows[0].count, 10);

    builder.limit(limitInt).offset(offset);
    const { sql, params } = builder.build();
    const result = await pool.query(sql, params);

    return {
      data: result.rows.map(row => new TeacherModel(row)),
      pagination: { total, page: pageInt, limit: limitInt }
    };
  }

  const { sql, params } = builder.build();
  const result = await pool.query(sql, params);

  return { data: result.rows.map(row => new TeacherModel(row)) };
};

exports.saveTeacherService = async ({ teacherDetails }) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    if (!teacherDetails || isBlank(JSON.stringify(teacherDetails))) {
      throw new BaseException("Request body is empty", 400);
    }

    if (teacherDetails.schoolId) {
      validateSchoolId(teacherDetails.schoolId)
    }

    const {
      id,
      teacherId,
      schoolId,
      fullName,
      address,
      teacherCapacity,
      birthDate,
      birthPlace,
      educationLevel,
      email,
      employmentStatus,
      endDate,
      joinDate,
      major,
      maritalStatus,
      nik,
      nuptk,
      phone,
      religion,
      status,
      gender,
      nip,
      educationName,
      picture
    } = teacherDetails;

    const builder = new CriteriaBuilder("school.teacher_user_mast", "insert");

    builder
      .set("id", id || uuidv4())
      .set("user_id", teacherId)
      .set("school_id", schoolId)
      .set("full_name", fullName)
      .set("address", address)
      .set("teacher_capacity", teacherCapacity ? JSON.stringify(teacherCapacity) : undefined)
      .set("birth_date", birthDate)
      .set("birth_place", birthPlace)
      .set("education_level", educationLevel)
      .set("email", email)
      .set("employment_status", employmentStatus)
      .set("end_date", endDate)
      .set("join_date", joinDate)
      .set("major", major)
      .set("marital_status", maritalStatus)
      .set("nik", nik)
      .set("nuptk", nuptk)
      .set("phone", phone)
      .set("religion", religion)
      .set("status", status)
      .set("gender", gender)
      .set("nip", nip)
      .set("education_name", educationName)
      .set("picture", picture)
      .set("created_by", "SYSTEM")
      .set("created_at", new Date());

    const { sql, params } = builder.build();
    await client.query(sql, params);

    await client.query("COMMIT");
    return { status: true };

  } catch (err) {
    await client.query("ROLLBACK");
    return { status: false, message: err.detail || err.message };
  } finally {
    client.release();
  }
};

exports.updateTeacherService = async ({ teacherDetails }) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    if (!teacherDetails || isBlank(JSON.stringify(teacherDetails))) {
      throw new BaseException("teacherDetails is required", 400);
    }

    if (schoolId) {
      await validateSchoolId(teacherDetails.schoolId)
    }

    const {
      teacherId,
      schoolId,
      fullName,
      address,
      teacherCapacity,
      birthDate,
      birthPlace,
      educationLevel,
      email,
      employmentStatus,
      endDate,
      joinDate,
      major,
      maritalStatus,
      nik,
      nuptk,
      phone,
      religion,
      status,
      gender,
      nip,
      educationName,
      picture
    } = teacherDetails;

    if (!teacherId) {
      throw new BaseException("mandatory param not found", 400);
    }
    const builder = new CriteriaBuilder("school.teacher_user_mast", "update");

    builder
      .whereId("user_id", teacherId)
      .set("school_id", schoolId)
      .set("full_name", fullName)
      .set("address", address)
      .set("teacher_capacity", teacherCapacity ? JSON.stringify(teacherCapacity) : undefined)
      .set("birth_date", birthDate)
      .set("birth_place", birthPlace)
      .set("education_level", educationLevel)
      .set("email", email)
      .set("employment_status", employmentStatus)
      .set("end_date", endDate)
      .set("join_date", joinDate)
      .set("major", major)
      .set("marital_status", maritalStatus)
      .set("nik", nik)
      .set("nuptk", nuptk)
      .set("phone", phone)
      .set("religion", religion)
      .set("status", status)
      .set("gender", gender)
      .set("nip", nip)
      .set("education_name", educationName)
      .set("picture", picture)
      .set("updated_at", new Date());

    const { sql, params } = builder.build();
    const teacherResult = await client.query(sql, params);

    await client.query("COMMIT");

    return {
      status: true,
      updated: { teacher: teacherResult.rowCount }
    };

  } catch (err) {
    await client.query("ROLLBACK");
    return { status: false, message: err.detail || err.message };
  } finally {
    client.release();
  }
};

exports.deleteTeacherService = async ({ teacherIds }) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    if (!teacherIds || !Array.isArray(teacherIds) || teacherIds.length === 0) {
      throw new BaseException("teacherIds must be a non-empty array", 400);
    }

    const placeholders = teacherIds.map((_, i) => `$${i + 1}`).join(',');
    const sql = `
      DELETE FROM curriculum.teacher_subject_mast
      WHERE id IN (${placeholders})
    `;

    const teacherResult = await client.query(sql, teacherIds);

    await client.query('COMMIT');
    return {
      count: teacherResult.rowCount
    };

  } catch (err) {
    await client.query('ROLLBACK');
    return { status: false, message: err.detail || err.message };
  } finally {
    client.release();
  }
};