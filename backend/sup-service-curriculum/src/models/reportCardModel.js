class ReportCardResponse {
  constructor({
    id,
    user_id,
    class_id,
    subject_code,
    subject_description,
    report_group,
    grade_group,
    subject_grade,
    subject_predicate,
    grade_description,
    additional_data,
  }) {
    this.id = id;
    this.userId = user_id;
    this.classId = class_id;
    this.subjectCode = subject_code;
    this.subjectDescription = subject_description;
    this.reportGroup = report_group;
    this.gradeGroup = grade_group;
    this.subjectGrade = subject_grade;
    this.subjectPredicate = subject_predicate;
    this.gradeDescription = grade_description;
    this.additionalData = additional_data;
  }
}

module.exports = ReportCardResponse;