class SubjectModel {
  constructor({
    id,
    subject_code,
    subject_desc,
    subject_category,
    subject_data,
    flag_active,
    created_at,
    created_by,
    updated_at,
    updated_by
  }) {
    this.id = id;
    this.subjectCode = subject_code;
    this.subjectDesc = subject_desc;
    this.subjectCategory = subject_category;
    this.subjectData = subject_data;
    this.flagActive = flag_active;
    this.createdAt = created_at;
    this.createdBy = created_by;
    this.updatedAt = updated_at;
    this.updatedBy = updated_by;
  }
}

module.exports = SubjectModel;
