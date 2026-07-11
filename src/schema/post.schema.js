import { Schema, Types, model } from "mongoose";

const postSchema = new Schema({
    title: {type: String},
    description: {type: String},
    userId: {type: Types.ObjectId,
        ref: "User"
    }
},{
    timestamps: true,
    versionKey: false
})

export default model("Post",postSchema)