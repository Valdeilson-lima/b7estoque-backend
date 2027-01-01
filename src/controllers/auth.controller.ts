import { Request, Response } from "express";
import { authLoginSchema } from "../validators/auth.validator";
import * as authService from "../services/auth.service";

export const login = async (req: Request, res: Response) => {
  const data = authLoginSchema.parse(req.body);
  const result = await authService.login(data.email, data.password);

  res
    .status(200)
    .json({ message: "Login realizado com sucesso", data: result });
};
