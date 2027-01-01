import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "../utils/apperror";

export const globalErrorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({ message: error.message });
  }

  if (error instanceof ZodError) {
    const errorMessage = error.issues.map((issue) => issue.message).join(", ");
    return res.status(400).json({ message: errorMessage });
  }

  console.error(error);
  return res.status(500).json({ message: "Erro interno do servidor" });
};
