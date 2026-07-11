import { BaseController } from "./base.controller.js";
import userSchema from "../schema/user.schema.js";

class UserController extends BaseController{
    constructor(){
        super(userSchema, "posts");
    }
}

export default new UserController("User","posts")