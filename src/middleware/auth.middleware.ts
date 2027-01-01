import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/apperror";
import { validateToken } from "../services/auth.service";

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new AppError("Não autorizado", 401);
  }

  const [schema, token] = authHeader.split(" ");

  if (schema !== "Bearer" || !token) {
    throw new AppError("Não autorizado", 401);
  }

  const user = await validateToken(token);

  req.token = token;
  req.user = user;

  next();
};
