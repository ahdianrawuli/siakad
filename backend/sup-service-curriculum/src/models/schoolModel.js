class SchoolProfileResponse {
  constructor({
    id,
    school_id,
    school_name,
    school_address,
    school_postal_code,
    school_province,
    school_city,
    school_district,
    school_village,
    school_npsn
  }) {
    this.id = id;
    this.schoolId = school_id;
    this.schoolName = school_name;
    this.schoolAddress = school_address;
    this.schoolPostalCode = school_postal_code;
    this.schoolProvince = school_province;
    this.schoolCity = school_city;
    this.schoolDistrict = school_district;
    this.schoolVillage = school_village;
    this.schoolNpsn = school_npsn;
  }
}

module.exports = SchoolProfileResponse;