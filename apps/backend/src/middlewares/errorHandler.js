import AppError from "../errors/AppError.js"
const errorHandler=(err, req,res,next)=>{
    const isKnown =err instanceof AppError && err.isOperational;
    const statusCode= isKnown ? err.statusCode : 500;

    res.status(statusCode).json({
        error:{
            code : isKnown ? err.code : "INTERNAL_ERROR",
            message : isKnown ? err.message : 'Internal server error',
            ...(err.details && {details: err.details}),
            ...(process.env.NODE_ENV==="development" && {stack: err.stack}) 
        },
    });

}

export default errorHandler;