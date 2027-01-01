import jwt, { SignOptions } from "jsonwebtoken";
import { AppError } from "./apperror";

export interface TokenPayload {
  id: string;
  email: string;
  isAdmin: string;
}

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new AppError("JWT_SECRET não configurado no servidor", 500);
  }
  return secret;
};

export const generateToken = (
  payload: TokenPayload,
  expiresIn: SignOptions["expiresIn"] = "7d"
): string => {
  return jwt.sign(payload, getJwtSecret(), { expiresIn });
};

export const verifyToken = (token: string): TokenPayload => {
  try {
    return jwt.verify(token, getJwtSecret()) as TokenPayload;
  } catch {
    throw new AppError("Token inválido ou expirado", 401);
  }
};
