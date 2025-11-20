import { createHmac, randomBytes } from "node:crypto";
import type { loginUserTypes, UserTypes } from "../types/userTypes.ts";
import { prismaClient } from "../lib/db.js";
import JWT from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_TOKEN_SECRET || "@!coderz123";

class UserService {
  private static generateHashPassword = (password: string, salt: string) => {
    const hashedPassword = createHmac("sha256", salt)
      .update(password)
      .digest("hex");
    return hashedPassword;
  };

  public static getUserById = (id: string) => {
    return prismaClient.user.findUnique({ where: { id }}) 
  }

  public static createUser(user: UserTypes) {
    const { firstName, lastName, email, password } = user;
    const salt = randomBytes(32).toString("hex");
    const PasswordHashed = UserService.generateHashPassword(password, salt);

    return prismaClient.user.create({
      data: { firstName, lastName, email, password: PasswordHashed, salt },
    });

  }

  private static getUserByEmail(email: string) {
    return prismaClient.user.findUnique({
      where: { email },
    });
  }

  public static async loginUser(user: loginUserTypes) {
    const { email, password } = user;
    const userData = await UserService.getUserByEmail(email);

    if (!userData) {
      throw new Error("User not found");
    }
    const salt = userData?.salt;
    const PasswordHashed = UserService.generateHashPassword(password, salt);

    if (PasswordHashed !== userData?.password) {
      throw new Error("Incorrect password");
    }

    // Gen Token
    const token = JWT.sign({id: userData?.id, email: userData?.email, fullName: userData?.firstName + " " + userData.lastName}, JWT_SECRET)
    return token
  }

  public static decodeToken = (token: string) => {
    return JWT.verify(token, JWT_SECRET);
  }
}

export default UserService;
