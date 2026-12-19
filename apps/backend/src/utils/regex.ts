class RegexUtil {
  static emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  static otpRegex = /^\d{6}$/;
  static useridRegex=/^(?!.*[_.-]{2})[a-zA-Z0-9](?:[a-zA-Z0-9._-]{0,18}[a-zA-Z0-9])?$/   

  static isValid_Email(email: string): boolean  {
    return this.emailRegex.test(email);
  }

  static isValidOtp(otp: string | number): boolean {
    return this.otpRegex.test(String(otp))
  }
  static isValidUserId=(userid:string):boolean=>{
    return this.useridRegex.test(userid);

  }
}

export default RegexUtil;
