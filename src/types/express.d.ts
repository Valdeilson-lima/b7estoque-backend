import { FormattedUser } from "../utils/user";

declare global {
  namespace Express {
    interface Request {
      user?: FormattedUser;
      token?: string;
    }
  }
}
