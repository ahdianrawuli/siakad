class SchoolScheduledResponse {
  constructor({
    academic_year,
    class_name,
    created_at,
    created_by,
    end_time,
    grade,
    id,
    school_id,
    start_time,
    subject_code,
    teacher_name,
    teacher_user_id,
    term_end,
    term_start,
    updated_at,
    updated_by
  }) {
    this.academicYear = academic_year;
    this.className = class_name;
    this.createdAt = created_at;
    this.createdBy = created_by;
    this.endTime = end_time;
    this.grade = grade;
    this.id = id;
    this.schoolId = school_id;
    this.startTime = start_time;
    this.subjectCode = subject_code;
    this.teacherName = teacher_name;
    this.teacherUserId = teacher_user_id;
    this.termEnd = term_end;
    this.termStart = term_start;
    this.updatedAt = updated_at;
    this.updatedBy = updated_by;
  }
}

module.exports = SchoolScheduledResponse;

