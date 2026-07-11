import { ApiError } from "../utils/ApiError.js"

export function validator(schema) {
    return (req, res, next)=> {
        const { error } = schema(req.body)
        if(error){
            throw new ApiError(error.details[0].message,422)
        }
        next()
    }
}