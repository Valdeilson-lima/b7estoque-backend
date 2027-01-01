import { Request, Response } from "express";
import { authLoginSchema } from "../validators/auth.validator";
import * as authService from "../services/auth.service";
import { AppError } from "../utils/apperror";

export const login = async (req: Request, res: Response) => {
  const data = authLoginSchema.parse(req.body);
  const result = await authService.login(data.email, data.password);

  res
    .status(200)
    .json({ message: "Login realizado com sucesso", data: result });
};

export const logout = async (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : undefined;

  if (!token) {
    return res.status(401).json({ message: "Token não fornecido" });
  }

  await authService.logout(token);

  res.status(200).json({ message: "Logout realizado com sucesso" });
};
