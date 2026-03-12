class ClassStudentModelResponse {
  constructor({
    id,
    user_id,
    class_id,
    status,
    created_at,
    created_by
  }) {
    this.id = id;
    this.userId = user_id;
    this.classId = class_id;
    this.status = status;
    this.createdAt = created_at;
    this.createdBy = created_by;
  }
}

module.exports = ClassStudentModelResponse;