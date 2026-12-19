export {};
declare global{
    namespace Express{
        interface Request{
            auth?:{
                customerId:string;
            }
        }
    }

}