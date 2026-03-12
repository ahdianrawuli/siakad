const pool = require('../config/db');
const AbsenceModelResponse = require('../models/absenceModel');
const { BaseException } = require('../utils/BaseException');

exports.getAbsences = async ({ grade, className, schoolId, subjectCode }) => {
  let baseQuery = `SELECT
      t.teacher_id,
      t.teacher_name,
      t.activity_category,
      t.grade,
      t.class_name,
      t.absence_date,
      t.absence_subject_code,
      absence_details ->> 'name' AS student,
      absence_details ->> 'reason' AS absence_reason
  FROM
      school.absences_user_mast t,
      jsonb_array_elements(t.absence_user -> 'absence') AS absence_details`;
  const conditions = [];
  const params = [];
  
  if (grade || !isBlank(grade)) {
    conditions.push(`grade = $${params.length + 1}`);
    params.push(grade);
  }
  if (className || !isBlank(className)) {
    conditions.push(`class_name = $${params.length + 1}`);
    params.push(className);
  }
  if (schoolId || !isBlank(schoolId)) {
    conditions.push(`school_id = $${params.length + 1}`);
    params.push(schoolId);
  }
  if (subjectCode || !isBlank(subjectCode)) {
    conditions.push(`absence_subject_code = $${params.length + 1}`);
    params.push(subjectCode);
  }
  if (conditions.length > 0) baseQuery += ` WHERE ${conditions.join(' AND ')}`;
  
  const result = await pool.query(baseQuery, params);
  return result.rows.map(row => new AbsenceModelResponse(row));
};

exports.inquiryClassService = async ({ schoolId, grade }) => {
  let query = `SELECT * FROM school.class_mast`;
  const conditions = [];
  const params = [];
  if (schoolId || !isBlank(schoolId)) {
    conditions.push(`school_id = $${params.length + 1}`);
    params.push(schoolId);
  }
  if (grade || !isBlank(grade)) {
    conditions.push(`class_grade = $${params.length + 1}`);
    params.push(grade);
  }
  if (conditions.length > 0) query += ` WHERE ${conditions.join(' AND ')}`;
  const result = await pool.query(query, params);
  return result.rows.map(row => new ClassModelResponse(row));
};

exports.submitAbsences = async ({req}) => {
  try {
    const {
      schoolId = null,
      teacherId,
      teacherName = null,
      grade,
      className,
      absenceDate,           // expected format 'yyyy-mm-dd'
      subjectCode,
      absences,
      absenceInputType = 'MANUAL',
      createdBy = 'SYSTEM'
    } = req.body || {};

    const activityQry = `
      SELECT activity_category
        FROM commons.activity_type_mast
       WHERE activity_code = $1
       LIMIT 1
    `;
    const activityRes = await pool.query(activityQry, [subjectCode]);
    const activityCategory = activityRes.rows?.[0]?.activity_category || 'DEFAULT';
    const absenceUserJson = JSON.stringify({ absence: absences });

    const insertSql = `
      INSERT INTO school.absences_user_mast
      (id, school_id, teacher_id, teacher_name, activity_category, grade, class_name, absence_date,
       absence_subject_code, absence_user, absence_input_type, created_at, created_by)
      VALUES (
        gen_random_uuid(),           -- id
        $1,                          -- school_id
        $2,                          -- teacher_id
        $3,                          -- teacher_name
        $4,                          -- activity_category
        $5,                          -- grade
        $6,                          -- class_name
        $7,                          -- absence_date
        $8,                          -- absence_subject_code
        $9::jsonb,                   -- absence_user
        $10,                         -- absence_input_type
        now(),                       -- created_at
        $11                          -- created_by
      )
      RETURNING id
    `;

    const params = [
      schoolId,
      teacherId,
      teacherName,
      activityCategory,
      grade,
      className,
      absenceDate,
      subjectCode,
      absenceUserJson,
      absenceInputType,
      createdBy
    ];

    const result = await pool.query(insertSql, params);
    return { status: true, id: result.rows?.[0]?.id || null };
  } catch (err) {
    if (err instanceof BaseException) throw err;
    console.error('submitAbsences error:', err);
    throw new BaseException('Failed to submit absences', 500);
  }
}

function isBlank(str) {
  return !str || /^\s*$/.test(str);
}