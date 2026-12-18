import { ConflictError, ValidationError } from "../errors/index.js"
import { prisma } from "../libs/prisma.js";
import RegexUtil from "../utils/regex.js";

const userExistanceForRegisterCheck=async(req,res,next)=>{
    console.log("in usercheck")
    if(!req.body?.email)throw new ValidationError("please provide all the fields",[{fields:["email"]}])
    const email=req.body.email;
    if(!RegexUtil.isValid_Email(email))throw new ValidationError("please provide a valid email address",[{fields:["email"]}]);
    const userExist=(await prisma.auth.findUnique({where:{email:email}}))?true:false;
    if(userExist)throw new ConflictError("users already exists");
    next()
}

export{userExistanceForRegisterCheck}