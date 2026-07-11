import { Router } from "express";
import postController from "../controller/post.controller.js";
import { validator } from "../middleware/validator.js";
import { PostValidation } from "../validation/post.validation.js";
const router = Router()

router.post('/',validator(PostValidation.create),postController.create)
    .get('/',postController.getAll)
    .get('/:id',postController.findById)
    .patch('/:id',validator(PostValidation.update),postController.update)
    .delete('/:id',postController.delete)

export default router;