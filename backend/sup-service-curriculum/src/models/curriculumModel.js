class CurriculumResponse {
  constructor({
    id,
    school_id,
    curriculum_code,
    curriculum_desc,
    grade,
    academic_year,
    curriculum_config,
    flag_active,
    created_at,
    created_by,
    updated_at,
    updated_by
    }) {
    this.curriculumId = id ;
    this.schoolId = school_id;
    this.curriculumCode = curriculum_code;
    this.curriculumDesc = curriculum_desc;
    this.grade = grade;
    this.academicYear = academic_year;
    this.curriculumConfig = curriculum_config;
    this.flagActive = flag_active;
    this.createdAt = created_at;
    this.createdBy = created_by;
    this.updatedAt = updated_at;
    this.updatedBy = updated_by;
    }
}
  
module.exports = CurriculumResponse;