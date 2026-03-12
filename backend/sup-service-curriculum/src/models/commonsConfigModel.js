class CommonsConfigModel {
  constructor({
    id,
    module_code,
    grade,
    school_id,
    config_code,
    config_json,
    version,
    flag_active
  }) {
    this.id = id;
    this.moduleCode = module_code;
    this.grade = grade;
    this.schoolId = school_id;
    this.configCode = config_code;
    this.configJson = config_json;
    this.version = version;
    this.flagActive = flag_active;
  }
}

module.exports = CommonsConfigModel;