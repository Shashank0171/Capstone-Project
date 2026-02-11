import { Schema,model } from "mongoose";

//Create user comment schema
const userCommentSchema=new Schema({
    user:{
        type:Schema.Types.ObjectId,
        ref:'user'
    },
    comment:{
        type:String
    }
})

//Create Article Schema
const articleSchema=new Schema({
    author:{
        type:Schema.Types.ObjectId,
        ref:'user',
        required:[true,"Author Id requried "]
    },
    title:{
        type:String,
        required:[true,"Title is requried"]

    },
    category:{
        type:String,
        required:[true,"Category is requried"]
    },
    content:{
        type:String,
        required:[true,"Content is requried"]
    },
    comments:[userCommentSchema],
    isArticleActive:{
        type:Boolean,
        default:true
    },
},{
    timestamps:true,
    strict:"throw",
    versionKey:false
})


export const ArticleModel=model('article',articleSchema)