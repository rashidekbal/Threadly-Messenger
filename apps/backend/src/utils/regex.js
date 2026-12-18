class RegexUtil{
    static emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    static isValid_Email(email){
        return email.match(this.emailRegex)
    }
}

export default RegexUtil