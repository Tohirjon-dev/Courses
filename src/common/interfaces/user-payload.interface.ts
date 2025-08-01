import { Roles } from '@prisma/client';

export interface userPayload {
  id: number;
  role: Roles;
}
