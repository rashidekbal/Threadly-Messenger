import { REDIS_OTP_SESSION_TIME_MS } from "../common/constant.js";
import redisClient from "./redisClient.js";

export default class RedisHelper{
    static deleteEntry=async(key)=>{
   return redisClient.del(key);
}

static addEntry=async(key,value,expiry)=>{
    return await redisClient.set(key,value,"EX",expiry);

}
static getEntry=async(key)=>{
    return await redisClient.get(key);
}
static incrementOtpSendCount=async(key)=>{
    let exisitngValue=Number(await redisClient.get(key));
    if(!exisitngValue)return await this.addEntry(key,1,REDIS_OTP_SESSION_TIME_MS,);
    await redisClient.del(key);
    return await this.addEntry(key,exisitngValue++,REDIS_OTP_SESSION_TIME_MS);
}
static async updateOtpTimeStamp(key){
    this.deleteEntry(key)
    this.addEntry(key,(Date.now()).toString(),REDIS_OTP_SESSION_TIME_MS);
}

}