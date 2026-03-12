import { Prisma } from '../generated/client'

// User table interface
export type UserWhereInput = Prisma.UserWhereInput;
export type UserSelect = Prisma.UserSelect;
export type UserUpdateInput = Prisma.UserUpdateInput;
export type UserInclude = Prisma.UserInclude;
export type UserWhereUniqueInput = Prisma.UserWhereUniqueInput;
export type UserOrderByWithRelationInput = Prisma.UserOrderByWithRelationInput;
export type UserCreateInput = Prisma.UserCreateInput;
export type UserUncheckedCreateInput = Prisma.UserUncheckedCreateInput;
export type UserUncheckedUpdateInput = Prisma.UserUncheckedUpdateInput;

// Menu table interface
export type MenuWhereInput = Prisma.MenuWhereInput | undefined;
export type MenuOrderByWithRelationInput = Prisma.MenuOrderByWithRelationInput;
export type MenuUncheckedCreateInput = Prisma.MenuUncheckedCreateInput;
export type MenuUncheckedUpdateInput = Prisma.MenuUncheckedUpdateInput;
export type MenuWhereUniqueInput = Prisma.MenuWhereUniqueInput;
export type MenuInclude = Prisma.MenuInclude;

// Role table interface
export type RoleWhereInput = Prisma.RoleWhereInput | undefined;
export type RoleOrderByWithRelationInput = Prisma.RoleOrderByWithRelationInput;
export type RoleUncheckedCreateInput = Prisma.RoleUncheckedCreateInput;
export type RoleUncheckedUpdateInput = Prisma.RoleUncheckedUpdateInput;
export type RoleWhereUniqueInput = Prisma.RoleWhereUniqueInput;

// Permission table interface
export type RolePermissionCreateManyInput = Prisma.RolePermissionCreateManyInput;
export type RolePermissionWhereInput = Prisma.RolePermissionWhereInput;

export type SchoolFcmTokenWhereInput = Prisma.SchoolFcmTokenWhereInput;
export type SchoolFcmTokenWhereUniqueInput = Prisma.SchoolFcmTokenWhereUniqueInput;
export type SchoolFcmTokenUncheckedCreateInput = Prisma.SchoolFcmTokenUncheckedCreateInput;
export type SchoolFcmTokenUpdateInput = Prisma.SchoolFcmTokenUpdateInput;
export type SchoolFcmTokenInclude = Prisma.SchoolFcmTokenInclude;

// Old Data Deleted
export type OldDataDeletedUncheckedCreateInput = Prisma.OldDataDeletedUncheckedCreateInput