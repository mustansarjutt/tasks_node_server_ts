import type { User } from "../types/index.ts";

const generateAccessToken = (user: User): string => {
  const accessToken = user.generateAccessToken();

  return accessToken;
}

export { generateAccessToken };