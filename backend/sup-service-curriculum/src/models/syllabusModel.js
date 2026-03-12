class SyllabusResponse {
  constructor({ id, school_id, class_grade, academic_year, syllabus_data, version, is_active }) {
    this.syllabusId = id;
    this.schoolId = school_id;
    this.classGrade = class_grade;
    this.academicYear = academic_year;
    this.syllabusData = syllabus_data;
    this.version = version;
    this.isActive = is_active;
  }
}

module.exports = SyllabusResponse;