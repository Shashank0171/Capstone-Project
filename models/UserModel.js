import { Schema,model} from "mongoose";

const UserSchema=new Schema({
    firstName:{
        type:String,
        requried:[true,"First name is requried"],
    },
    lastName:{
        type:String,
    },
    email:{
        type:String,
        requried:[true,"Email is requried"],
        unique:[true,"Email already existed"]
    },
    password:{
        type:String,
        requried:[true,"Password is requried"]
    },
    profileImageUrl:{
        type:String,
    },
    role:{
        type:String,
        enum:["AUTHOR","USER","ADMIN"],
        requried:[true,"{Value} is an invalid role"],
    },
    isActive:{
        type:Boolean,
        default:true,
    }
},{
    timestamp:true,
    strict:"throw",
    versionKey:false

})

export const UserTypeModel=model("user",UserSchema)