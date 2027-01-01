import bcrypt from "bcrypt";

export const hashPassword = async (password: string) => {
  // 1. Gerar o hash da senha usando bcrypt
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  return hashedPassword;
};

export const verifyPassword = async (
  password: string,
  hashedPassword: string
) => {
  return bcrypt.compare(password, hashedPassword);
};
