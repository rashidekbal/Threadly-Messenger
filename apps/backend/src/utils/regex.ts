class RegexUtil {
  static emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  static otpRegex = /^\d{6}$/;

  static isValid_Email(email: string): RegExpMatchArray | null {
    return email.match(this.emailRegex);
  }

  static isValidOtp(otp: string | number): RegExpMatchArray | null {
    return String(otp).match(this.otpRegex);
  }
}

export default RegexUtil;
