import { AppError } from "../utils/apperror";
import { generateToken, verifyToken } from "../utils/jwt";
import { verifyPassword } from "../utils/password";
import { formatUser } from "../utils/user";
import {
  getUserByEmail,
  getUserByToken,
  updateUserToken,
} from "./user.service";

export const login = async (email: string, password: string) => {
  const user = await getUserByEmail(email);

  if (!user) {
    throw new AppError("Email ou senha inválidos", 401);
  }

  const isPasswordValid = await verifyPassword(password, user.password);

  if (!isPasswordValid) {
    throw new AppError("Email ou senha inválidos", 401);
  }

  const token = generateToken({
    id: user.id,
    email: user.email,
    isAdmin: user.isAdmin,
  });

  await updateUserToken(user.id, token);

  return {
    token,
    user: formatUser(user),
  };
};

export const logout = async (token: string) => {
  const user = await getUserByToken(token);

  if (!user) {
    throw new AppError("Token inválido", 401);
  }

  await updateUserToken(user.id, null);
};

export const validateToken = async (token: string) => {
  verifyToken(token);

  const user = await getUserByToken(token);
  console.log("User found by token:", user);
  if (!user) {
    throw new AppError("Não autorizado", 401);
  }

  return formatUser(user);
};
