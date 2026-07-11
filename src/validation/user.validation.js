import Joi from "joi"

export class UserValidation {
    static create(data){
        const user = Joi.object({
            username: Joi.string().min(4).required(),
            email: Joi.string().email().required()
        })
        return user.validate(data)
    }
    
    static update(data){
        const user = Joi.object({
            username: Joi.string().min(4).optional(),
            email: Joi.string().email().optional()
        })
        return user.validate(data)
    }
}