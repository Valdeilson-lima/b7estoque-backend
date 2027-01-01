import { User } from "../db/schema";

export const formatUser = (user: User) => {
  const { password, token, ...formattedUser } = user;

  if (user.avatar) {
    formattedUser.avatar = `${process.env.BASE_URL}/static/avatars/${user.avatar}`;
  }
  return formattedUser;
};

export type FormattedUser = ReturnType<typeof formatUser>;
