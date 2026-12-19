import {
  AuthProvider,
  RegistrationState,
} from "../../generated/prisma/enums.ts";
import { prisma } from "../libs/prisma.ts";
import { v7 as uuidv7 } from "uuid";

export default class AuthService {
  static async registerEmailUser(email: string) {
    const customerId = uuidv7();

    return prisma.$transaction([
      prisma.user.create({
        data: {
          customerId: customerId,
          email:email,
          createdAt: Date.now().toString(),
        },
      }),
      prisma.auth.create({
        data: {
          customerId: customerId,
          authProvider: AuthProvider.DIRECT,
          email:email,
          registrationState: RegistrationState.PENDING,
        },
      }),
    ]);
  }
}
