class TeacherModel {
  constructor({
    id,
    user_id,
    school_id,
    full_name,
    address,
    teacher_capacity,
    created_at,
    created_by,
    updated_at,
    updated_by,
    birth_date,
    birth_place,
    education_level,
    email,
    employment_status,
    end_date,
    join_date,
    major,
    marital_status,
    nik,
    nuptk,
    phone,
    religion,
    status,
    gender,
    nip,
    education_name,
    picture
  }) {
    this.id = id;
    this.teacherId = user_id;
    this.schoolId = school_id;
    this.fullName = full_name;
    this.address = address;
    this.teacherCapacity = teacher_capacity;
    this.createdAt = created_at;
    this.createdBy = created_by;
    this.updatedAt = updated_at;
    this.updatedBy = updated_by;
    this.birthDate = birth_date;
    this.birthPlace = birth_place;
    this.educationLevel = education_level;
    this.email = email;
    this.employmentStatus = employment_status;
    this.endDate = end_date;
    this.joinDate = join_date;
    this.major = major;
    this.maritalStatus = marital_status;
    this.nik = nik;
    this.nuptk = nuptk;
    this.phone = phone;
    this.religion = religion;
    this.status = status;
    this.gender = gender;
    this.nip = nip;
    this.educationName = education_name;
    this.picture = picture;
  }
}

module.exports = TeacherModel;