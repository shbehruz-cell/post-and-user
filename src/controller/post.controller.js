import { BaseController } from "./base.controller.js";
import postSchema from "../schema/post.schema.js";

class PostController extends BaseController{
    constructor(){
        super(postSchema, "userId");
    }
}

export default new PostController()