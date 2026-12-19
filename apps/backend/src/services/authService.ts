import {
  AuthProvider,
  RegistrationState,
} from "../../generated/prisma/enums.ts";
import { REDIS_SESSION_EXPIRE_TIME_S } from "../common/constant.ts";
import { prisma } from "../libs/prisma.ts";
import RedisHelper from "../redis/redisHelper.ts";
import { v7 as uuidv7 } from "uuid";

const getSessionKey = (customerId: string) => `UserSession:${customerId}`;

export default class AuthService {
  static async registerEmailUser(email: string) {
    const customerId = uuidv7();
    await prisma.$transaction([
      prisma.user.create({
        data: {
          customerId: customerId,
          email: email,
          createdAt: Date.now().toString(),
        },
      }),
      prisma.auth.create({
        data: {
          customerId: customerId,
          authProvider: AuthProvider.DIRECT,
          email: email,
          registrationState: RegistrationState.PENDING,
        },
      }),
    ]);
    return customerId;
  }

  static async getLoginUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      select: {
        customerId: true,
        username: true,
        userid: true,
        profile: true,
        auths: {
          select: { registrationState: true },
          take: 1,
        },
      },
    });
  }

  static async cacheSession(
    customerId: string,
    sessionId: string,
  ): Promise<void> {
    await RedisHelper.addEntry(
      getSessionKey(customerId),
      sessionId,
      REDIS_SESSION_EXPIRE_TIME_S,
    );
  }

  static async createSession(customerId: string): Promise<string> {
    const sessionId = uuidv7();
    await prisma.auth.update({
      where: { customerId },
      data: { sessionId },
    });
    await this.cacheSession(customerId, sessionId);
    return sessionId;
  }

  static async validateSession(
    customerId: string,
    sessionId: string,
  ): Promise<boolean> {
    const cachedSessionId = await RedisHelper.getEntry(
      getSessionKey(customerId),
    );
    if (cachedSessionId) {
      return cachedSessionId === sessionId;
    }

    const record = await prisma.auth.findUnique({
      where: { customerId },
      select: { sessionId: true },
    });
    if (!record?.sessionId) {
      return false;
    }

    await this.cacheSession(customerId, record.sessionId);
    return record.sessionId === sessionId;
  }

  static async invalidateSession(customerId: string): Promise<void> {
    await prisma.auth.update({
      where: { customerId },
      data: { sessionId: null },
    });
    await RedisHelper.deleteEntry(getSessionKey(customerId));
  }
}
