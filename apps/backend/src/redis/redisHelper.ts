import { REDIS_OTP_SESSION_TIME_MS } from "../common/constant.ts";
import redisClient from "./redisClient.ts";

export default class RedisHelper {
  static deleteEntry = async (key: string): Promise<number> => {
    return await redisClient.del(key);
  };

  static addEntry = async (
    key: string,
    value: string | number,
    expiry: number,
  ): Promise<string | null> => {
    return await redisClient.set(key, String(value), { EX: expiry });
  };

  static getEntry = async (key: string): Promise<string | null> => {
    return await redisClient.get(key);
  };

  static incrementOtpSendCount = async (key: string): Promise<string | null> => {
    let exisitngValue = Number(await redisClient.get(key));
    if (!exisitngValue) {
      return await this.addEntry(key, 1, REDIS_OTP_SESSION_TIME_MS);
    }
    await redisClient.del(key);
    return await this.addEntry(key, ++exisitngValue, REDIS_OTP_SESSION_TIME_MS);
  };

  static async updateOtpTimeStamp(key: string): Promise<void> {
    await  this.deleteEntry(key);
    await this.addEntry(key, Date.now().toString(), REDIS_OTP_SESSION_TIME_MS);
  }
}
