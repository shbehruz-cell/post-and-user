import { successRes } from "../utils/succesRes.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncCatch } from "../middleware/asyncCatch.js";

export class BaseController {
    constructor(schema,populate){
        this.schema = schema,
        this.populate = populate
    }

    create = asyncCatch(async (req, res)=>{
        const data = await this.schema.create(req.body)
        return successRes(res,data)
    })

    getAll = asyncCatch(async (req, res)=>{
        const data = await this.schema.find().populate(this.populate)
        return successRes(res, data)
    })

    findById = asyncCatch(async (req, res)=>{
        const data = await this.schema.findById(req.params.id).populate(this.populate)
        if(!data){
            throw new ApiError("Not Found",404)
        }
        return successRes(res, data)
    })

    update = asyncCatch(async (req,res)=>{
        const data = await this.schema.findByIdAndUpdate(req.params.id,req.body,{new: true})
        if(!data){
            throw new ApiError("Not Found",404)
        }
        return successRes(res, data)
    })

    delete = asyncCatch(async (req, res)=>{
        const data = await this.schema.findByIdAndDelete(req.params.id)
        if(!data){
            throw new ApiError("Not Found",404)
        }
        return successRes(res, {})
    })
}