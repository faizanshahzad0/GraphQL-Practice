import UserService from "../../services/user.js";
import type { loginUserTypes, UserTypes } from "../../types/userTypes.js";

export const queries = {
  loginUser: async (_: any, user: loginUserTypes) => {
    const token = await UserService.loginUser(user);
    if (!token) {
      throw new Error("Token generation failed something went wrong!");
    }
    return token;
  },

  getCurrentLoggedInUser: async (_: any, params: any, context: any) => {
    if (context && context.User) {
      const id = context.User.id;
      const user = await UserService.getUserById(id);
      return user;
    }
    throw new Error("I don't know who are you!");
  },
};

export const mutations = {
  createUser: async (_: any, user: UserTypes) => {
    const newUser = await UserService.createUser(user);
    return newUser.id;
  },
};

export const resolvers = {
  queries,
  mutations,
};
