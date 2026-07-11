export function globalErrorHandle(err,req,res,next){
    const customErr = {
        statusCode: err.status ? err.status : 500,
        message: err.message ? err.message : "Internal Server Error"
    }
    return res.status(customErr.statusCode).json(customErr)
}