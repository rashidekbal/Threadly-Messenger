import { RegistrationState } from "../../generated/prisma/enums.ts";
import { prisma } from "../libs/prisma.ts";

class UserService {
  static updateProfilepic = async (profileUrl: string, customerId: string) => {
    return await prisma.user.update({
      where: { customerId: customerId },
      data: {
        profile: profileUrl,
      },
    });
  };

  static completeOnboarding = async (
    customerId: string,
    userid: string,
    username: string,
    sessionId: string,
  ) => {
    return await prisma.$transaction([
      prisma.user.update({ where: { customerId }, data: { userid, username } }),
      prisma.auth.update({
        where: { customerId },
        data: {
          userid,
          sessionId,
          registrationCompletionDate: Date.now().toString(),
          registrationState: RegistrationState.COMPLETED,
        },
      }),
    ]);
  };

  static getProfile = async (customerId: string): Promise<string | null> => {
    const user = await prisma.user.findFirst({
      select: { profile: true },
      where: { customerId },
    });
    return user?.profile ?? null;
  };

  static isUserIdTaken = async (userid: string): Promise<boolean> => {
    const existing = await prisma.user.findFirst({
      select: { customerId: true },
      where: { userid },
    });
    return existing !== null;
  };
}

export default UserService;