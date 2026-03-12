class ClassModelResponse {
  constructor({
    id,
    class_name,
    class_grade,
    school_id,
    flag_active
  }) {
    this.id = id;
    this.schoolId = school_id;
    this.className = class_name;
    this.classGrade = class_grade;
    this.flagActive = flag_active;
  }
}

module.exports = ClassModelResponse;