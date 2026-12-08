import { z } from 'zod';

import { pageRequestSchema, pageResponseSchema } from '~/shared/schemas';
import { departmentListResponseSchema } from './department';
import { positionListResponseSchema } from './position';

const profileSortPath = z.enum(['EMPLOYEE', 'POSITION', 'DEPARTMENT'] as const);

export const profileListRequestSchema = pageRequestSchema(profileSortPath);

const allowedProfileTeamsSchema = z.array(z.string());

const profileResponseSchema = z.object({
  employeeId: z.string().transform((val) => BigInt(val)),
  employeeCode: z.string(),
  employeeRole: z.enum(['DEPARTMENT_CHIEF', 'TEAM_CHIEF', 'EMPLOYEE', 'LEFT']),
  employeeName: z.string(),
  positionCode: z.string(),
  positionName: z.string(),
  departmentCode: z.string(),
  departmentName: z.string(),
  teamCode: z.string(),
  teamName: z.string(),
  phone: z.string(),
  email: z.string(),
  createdBy: z.string().nullable(),
  createdEmployeeName: z.string().nullable(),
  updatedBy: z.string().nullable(),
  updatedEmployeeName: z.string().nullable(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  deletedAt: z.coerce.date().nullable(),
});

export const profileDetailResponseSchema = profileResponseSchema.extend({
  departments: departmentListResponseSchema,
  positions: positionListResponseSchema,
  allowedProfileTeams: allowedProfileTeamsSchema,
});

export const employeeCodeResponseSchema = z.object({
  employeeCode: z.string(),
});

export const profileListResponseSchema = z.object({
  employeeProfiles: pageResponseSchema(profileResponseSchema),
  departments: departmentListResponseSchema,
  positions: positionListResponseSchema,
  allowedProfileTeams: allowedProfileTeamsSchema,
});

export type ProfileSortPath = z.infer<typeof profileSortPath>;
export type ProfileListRequestDto = z.infer<typeof profileListRequestSchema>;
export type ProfileResponseDto = z.infer<typeof profileResponseSchema>;
export type ProfileDetailResponseDto = z.infer<
  typeof profileDetailResponseSchema
>;
export type ProfileListResponseDto = z.infer<typeof profileListResponseSchema>;
export type EmployeeCodeResponseDto = z.infer<
  typeof employeeCodeResponseSchema
>;
