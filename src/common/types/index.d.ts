import { userPayload } from '../interfaces/user-payload.interface';

declare global {
  namespace Express {
    export interface Request {
      user?: userPayload;
    }
  }
}
