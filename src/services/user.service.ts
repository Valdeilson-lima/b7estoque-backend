import { eq } from "drizzle-orm";
import { db } from "../db/connection";
import { NewUser, users } from "../db/schema";
import { hashPassword } from "../utils/password";
import { formatUser } from "../utils/user";
import { AppError } from "../utils/apperror";

export const createUser = async (data: NewUser) => {
  // 1. Verificar se o usuário já existe no banco de dados
  const existingUser = await getUserByEmail(data.email);

  if (existingUser) {
    throw new AppError("Usuário já existe", 409);
  }
  // 2. Criar o hash da senha do usuário
  const hashedPassword = await hashPassword(data.password);

  // 3. Salvar o usuário no banco de dados
  const [newUser] = await db
    .insert(users)
    .values({
      ...data,
      password: hashedPassword,
    })
    .returning();

  if (!newUser) {
    throw new AppError(
      "Não foi possível retornar os dados do usuário criado",
      500
    );
  }

  return formatUser(newUser);
};

export const getUserByEmail = async (email: string) => {
  // 1. Buscar o usuário no banco de dados pelo email
  const result = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1)
    .execute();

  const user = result[0];
  if (!user || user.deletedAt) {
    return null;
  }
  // 2. Retornar o usuário encontrado ou null se não encontrado
  return user;
};

export const getUserByToken = async (token: string) => {
  const result = await db
    .select()
    .from(users)
    .where(eq(users.token, token))
    .limit(1)
    .execute();

  const user = result[0];
  if (!user || user.deletedAt) {
    return null;
  }

  return user;
};

export const updateUserToken = async (userId: string, token: string | null) => {
  await db
    .update(users)
    .set({
      token,
      updatedAt: new Date(),
    })
    .where(eq(users.id, userId));
};
