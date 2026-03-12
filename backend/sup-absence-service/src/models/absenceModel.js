class AbsenceModel {
  constructor({
    teacher_id,
    teacher_name,
    activity_category,
    grade,
    class_name,
    absence_date,
    absence_subject_code,
    student,
    absence_reason
  }) {
    this.teacherId = teacher_id;
    this.teacherName = teacher_name;
    this.activityCategory = activity_category;
    this.grade = grade;
    this.className = class_name;
    this.absenceDate = absence_date;
    this.absenceSubjectCode = absence_subject_code;
    this.student = student;
    this.absenceReason = absence_reason;
  }
}

module.exports = AbsenceModel;