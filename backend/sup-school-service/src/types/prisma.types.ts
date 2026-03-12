import { Prisma } from '../generated/client'

export type SortOrder = Prisma.SortOrder;

// School
export type SchoolWhereInput = Prisma.school_mastWhereInput;
export type SchoolSelect = Prisma.school_mastSelect;
export type SchoolInclude = Prisma.school_mastInclude;
export type SchoolUpdateInput = Prisma.school_mastUpdateInput;
export type SchoolWhereUniqueInput = Prisma.school_mastWhereUniqueInput;
export type SchoolOrderByWithRelationInput = Prisma.school_mastOrderByWithRelationInput;
export type SchoolCreateInput = Prisma.school_mastCreateInput;
export type SchoolUncheckedCreateInput = Prisma.school_mastUncheckedCreateInput;
export type SchoolUncheckedUpdateInput = Prisma.school_mastUncheckedUpdateInput;


export type FoundationWhereInput = Prisma.foundationWhereInput;
export type FoundationInclude = Prisma.foundationInclude;
export type FoundationOrderByWithRelationInput = Prisma.foundationOrderByWithRelationInput;

// Staff
export type StaffWhereInput = Prisma.staffWhereInput;
export type StaffSelect = Prisma.staffSelect;
export type StaffInclude = Prisma.staffInclude;
export type StaffUpdateInput = Prisma.staffUpdateInput;
export type StaffWhereUniqueInput = Prisma.staffWhereUniqueInput;
export type StaffOrderByWithRelationInput = Prisma.staffOrderByWithRelationInput;
export type StaffCreateInput = Prisma.staffCreateInput;
export type StaffUncheckedCreateInput = Prisma.staffUncheckedCreateInput;
export type StaffUncheckedUpdateInput = Prisma.staffUncheckedUpdateInput;

// Teacher
export type TeacherWhereInput = Prisma.teacher_user_mastWhereInput;
export type TeacherSelect = Prisma.teacher_user_mastSelect;
export type TeacherInclude = Prisma.teacher_user_mastInclude;
export type TeacherUpdateInput = Prisma.teacher_user_mastUpdateInput;
export type TeacherWhereUniqueInput = Prisma.teacher_user_mastWhereUniqueInput;
export type TeacherOrderByWithRelationInput = Prisma.teacher_user_mastOrderByWithRelationInput;
export type TeacherCreateInput = Prisma.teacher_user_mastCreateInput;
export type TeacherUncheckedCreateInput = Prisma.teacher_user_mastUncheckedCreateInput;
export type TeacherUncheckedUpdateInput = Prisma.teacher_user_mastUncheckedUpdateInput;

// School Facility
export type SchoolFacilityWhereInput = Prisma.school_facilityWhereInput;
export type SchoolFacilitySelect = Prisma.school_facilitySelect;
export type SchoolFacilityInclude = Prisma.school_facilityInclude;
export type SchoolFacilityUpdateInput = Prisma.school_facilityUpdateInput;
export type SchoolFacilityWhereUniqueInput = Prisma.school_facilityWhereUniqueInput;
export type SchoolFacilityOrderByWithRelationInput = Prisma.school_facilityOrderByWithRelationInput;
export type SchoolFacilityCreateInput = Prisma.school_facilityCreateInput;
export type SchoolFacilityUncheckedCreateInput = Prisma.school_facilityUncheckedCreateInput;
export type SchoolFacilityUncheckedUpdateInput = Prisma.school_facilityUncheckedUpdateInput;

// school Structure
export type SchoolStructureUncheckedCreateInput = Prisma.school_structureUncheckedCreateInput;
export type SchoolStructureUncheckedUpdateInput = Prisma.school_structureUncheckedUpdateInput;
export type SchoolStructureWhereInput = Prisma.school_structureWhereInput;
export type SchoolStructureWhereUniqueInput = Prisma.school_structureWhereUniqueInput;

// PPDB
export type PpdbWhereInput = Prisma.ppdbWhereInput;
export type PpdbSelect = Prisma.ppdbSelect;
export type PpdbInclude = Prisma.ppdbInclude;
export type PpdbUpdateInput = Prisma.ppdbUpdateInput;
export type PpdbWhereUniqueInput = Prisma.ppdbWhereUniqueInput;
export type PpdbOrderByWithRelationInput = Prisma.ppdbOrderByWithRelationInput;
export type PpdbCreateInput = Prisma.ppdbCreateInput;
export type PpdbUncheckedCreateInput = Prisma.ppdbUncheckedCreateInput;
export type PpdbUncheckedUpdateInput = Prisma.ppdbUncheckedUpdateInput;

// PPDB DETAIL
export type PpdbPeriodWhereInput = Prisma.ppdb_periodWhereInput;
export type PpdbPeriodInclude = Prisma.ppdb_periodInclude;
export type PpdbPeriodUncheckedCreateInput = Prisma.ppdb_periodUncheckedCreateInput;
export type PpdbPeriodUncheckedUpdateInput = Prisma.ppdb_periodUncheckedCreateWithoutPpdbInput;
export type PpdbPeriodWhereUniqueInput = Prisma.ppdb_periodWhereUniqueInput;

// Class
export type ClassWhereInput = Prisma.class_mastWhereInput | undefined;
export type ClassSelect = Prisma.class_mastSelect;
export type ClassInclude = Prisma.class_mastInclude;
export type ClassUpdateInput = Prisma.class_mastUpdateInput;
export type ClassWhereUniqueInput = Prisma.class_mastWhereUniqueInput;
export type ClassOrderByWithRelationInput = Prisma.class_mastOrderByWithRelationInput;
export type ClassCreateInput = Prisma.class_mastCreateInput;
export type ClassUncheckedCreateInput = Prisma.class_mastUncheckedCreateInput;
export type ClassUncheckedUpdateInput = Prisma.class_mastUncheckedUpdateInput;

// Template
export type TemplateWhereInput = Prisma.templateWhereInput | undefined;
export type TemplateSelect = Prisma.templateSelect;
export type TemplateUpdateInput = Prisma.templateUpdateInput;
export type TemplateUncheckedUpdateInput = Prisma.templateUncheckedUpdateInput;
export type TemplateOrderByWithRelationInput = Prisma.templateOrderByWithRelationInput;
export type TemplateWhereUniqueInput = Prisma.templateWhereUniqueInput;

// Dormitory
export type DormitoryWhereInput = Prisma.dormitoriesWhereInput | undefined;
export type DormitorySelect = Prisma.dormitoriesSelect;
export type DormitoryInclude = Prisma.dormitoriesInclude;
export type DormitoryWhereUniqueInput = Prisma.dormitoriesWhereUniqueInput;
export type DormitoryOrderByWithRelationInput = Prisma.dormitoriesOrderByWithRelationInput;
export type DormitoryCreateInput = Prisma.dormitoriesCreateInput;
export type DormitoryUncheckedCreateInput = Prisma.dormitoriesUncheckedCreateInput;
export type DormitoryUncheckedUpdateInput = Prisma.dormitoriesUncheckedUpdateInput;

// Dormitory Room
export type DormitoryRoomWhereInput = Prisma.dormitory_roomsWhereInput | undefined;
export type DormitoryRoomSelect = Prisma.dormitory_roomsSelect;
export type DormitoryRoomInclude = Prisma.dormitory_roomsInclude;
export type DormitoryRoomWhereUniqueInput = Prisma.dormitory_roomsWhereUniqueInput;
export type DormitoryRoomOrderByWithRelationInput = Prisma.dormitory_roomsOrderByWithRelationInput;
export type DormitoryRoomCreateInput = Prisma.dormitory_roomsCreateInput;
export type DormitoryRoomUncheckedCreateInput = Prisma.dormitory_roomsUncheckedCreateInput;
export type DormitoryRoomUncheckedUpdateInput = Prisma.dormitory_roomsUncheckedUpdateInput;

// Dormitory Room Student
export type DormitoryRoomStudentWhereInput = Prisma.dormitory_room_studentsWhereInput | undefined;
export type DormitoryRoomStudentSelect = Prisma.dormitory_room_studentsSelect;
export type DormitoryRoomStudentInclude = Prisma.dormitory_room_studentsInclude;
export type DormitoryRoomStudentWhereUniqueInput = Prisma.dormitory_room_studentsWhereUniqueInput;
export type DormitoryRoomStudentOrderByWithRelationInput = Prisma.dormitory_room_studentsOrderByWithRelationInput;
export type DormitoryRoomStudentCreateInput = Prisma.dormitory_room_studentsCreateInput;
export type DormitoryRoomStudentUncheckedCreateInput = Prisma.dormitory_room_studentsUncheckedCreateInput;
export type DormitoryRoomStudentUncheckedUpdateInput = Prisma.dormitory_room_studentsUncheckedUpdateInput;

// Dormitory Unit
export type DormitoryUnitWhereInput = Prisma.dormitory_unitsWhereInput | undefined;
export type DormitoryUnitSelect = Prisma.dormitory_unitsSelect;
export type DormitoryUnitInclude = Prisma.dormitory_unitsInclude;
export type DormitoryUnitWhereUniqueInput = Prisma.dormitory_unitsWhereUniqueInput;
export type DormitoryUnitOrderByWithRelationInput = Prisma.dormitory_unitsOrderByWithRelationInput;
export type DormitoryUnitCreateInput = Prisma.dormitory_unitsCreateInput;
export type DormitoryUnitUncheckedCreateInput = Prisma.dormitory_unitsUncheckedCreateInput;
export type DormitoryUnitUncheckedUpdateInput = Prisma.dormitory_unitsUncheckedUpdateInput;

// Position
export type PositionWhereInput = Prisma.positionWhereInput;
export type PositionCreateInput = Prisma.positionCreateInput;
export type PositionOrderByWithRelationInput = Prisma.positionOrderByWithRelationInput;
export type PositionUpdateUncheckedInput = Prisma.positionUncheckedUpdateInput;
export type PositionWhereUniqueInput = Prisma.positionWhereUniqueInput;

// Old Data Deleted
export type OldDataDeletedUncheckedCreateInput = Prisma.old_data_deletedUncheckedCreateInput

// School Config 
export type SchoolConfigWhereInput = Prisma.school_configWhereInput;
export type SchoolConfigOrderByWithRelationInput = Prisma.school_configOrderByWithRelationInput;

// SchoolRegistrationPath
export type SchoolRegistrationPathInput = Prisma.school_registration_pathCreateInput;
export type SchoolRegistrationPathWhereInput = Prisma.school_registration_pathWhereInput;
export type SchoolRegistrationPathSelect = Prisma.school_registration_pathSelect;
export type SchoolRegistrationPathInclude = Prisma.school_registration_pathInclude;
export type SchoolRegistrationPathUpdateInput = Prisma.school_registration_pathUpdateInput;
export type SchoolRegistrationPathWhereUniqueInput = Prisma.school_registration_pathWhereUniqueInput;
export type SchoolRegistrationPathOrderByWithRelationInput = Prisma.school_registration_pathOrderByWithRelationInput;
export type SchoolRegistrationPathCreateInput = Prisma.school_registration_pathCreateInput;
export type SchoolRegistrationPathUncheckedCreateInput = Prisma.school_registration_pathUncheckedCreateInput;
export type SchoolRegistrationPathUncheckedUpdateInput = Prisma.school_registration_pathUncheckedUpdateInput;

// Extracurricular Unit
export type ExtracurricularWhereInput = Prisma.extracurricularsWhereInput | undefined;
export type ExtracurricularSelect = Prisma.extracurricularsSelect;
export type ExtracurricularInclude = Prisma.extracurricularsInclude;
export type ExtracurricularWhereUniqueInput = Prisma.extracurricularsWhereUniqueInput;
export type ExtracurricularOrderByWithRelationInput = Prisma.extracurricularsOrderByWithRelationInput;
export type ExtracurricularCreateInput = Prisma.extracurricularsCreateInput;
export type ExtracurricularUncheckedCreateInput = Prisma.extracurricularsUncheckedCreateInput;
export type ExtracurricularUncheckedUpdateInput = Prisma.extracurricularsUncheckedUpdateInput;

// Extracurricular Student
export type ExtracurricularStudentWhereInput = Prisma.student_extracurricularWhereInput | undefined;
export type ExtracurricularStudentSelect = Prisma.student_extracurricularSelect;
export type ExtracurricularStudentInclude = Prisma.student_extracurricularInclude;
export type ExtracurricularStudentWhereUniqueInput = Prisma.student_extracurricularWhereUniqueInput;
export type ExtracurricularStudentOrderByWithRelationInput = Prisma.student_extracurricularOrderByWithRelationInput;
export type ExtracurricularStudentCreateInput = Prisma.student_extracurricularCreateInput;
export type ExtracurricularStudentUncheckedCreateInput = Prisma.student_extracurricularUncheckedCreateInput;
export type ExtracurricularStudentUncheckedUpdateInput = Prisma.student_extracurricularUncheckedUpdateInput;