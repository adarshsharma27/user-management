import {mongoose} from "mongoose"

const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:[true, "Name is required"],
        trim:true,
        maxLength:[50, "Name cannot exceed 50 characters"],
        minLength:[3, "Name should have more than 3 characters"],
        unique:true,
    },
    email:{
        type:String,
        required:[true, "Email is required"],
        unique:true,
        lowercase:true,
    },
    role:{
        type:String,
        required:[true, "Role is required"],
        enum:["admin", "editor", "viewer"],
        default:"viewer",
        lowercase:true,
    },
    status:{
        type:String,
        required:[true, "Status is required"],
        enum:["active", "inactive","invited"],
        default:"active",
        lowercase:true,
    },
    
},{timestamps:true,})

export const User= mongoose.models.User || mongoose.model("User", userSchema)