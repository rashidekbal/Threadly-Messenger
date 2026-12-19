import { RegistrationState } from "../../generated/prisma/enums.ts";

type jwtToken={
    customerId:string,
    isRegistrationToken:boolean,
    isVerified:boolean,
    sessionId?:string
}
type loginResponse={
    customerId:string,
    profile:string|null
    username:string|null,
    userid:string|null,
    token:string,
    registrationState:RegistrationState
}
export{jwtToken,loginResponse}