import { Router } from "express";
import userController from "../controller/user.controller.js";
import { validator } from "../middleware/validator.js";
import { UserValidation } from "../validation/user.validation.js";
const router = Router()

router.post('/',validator(UserValidation.create),userController.create)
    .get('/',userController.getAll)
    .get('/:id',userController.findById)
    .patch('/:id',validator(UserValidation.update),userController.update)
    .delete('/:id',userController.delete)

export default router;