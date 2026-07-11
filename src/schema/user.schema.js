import { Schema,Types,model } from "mongoose";

const userSchema = new Schema({
    id: {type: Types.ObjectId},
    username: {type: String,unique: true},
    email: {type: String}
},{
    timestamps: true,
    versionKey: false,
    toObject: {virtuals: true},
    toJSON: {virtuals: true} 
})

userSchema.virtual('posts',{
    ref: "Post",
    localField: '_id',
    foreignField: 'userId'
})

export default model("User",userSchema)