import exp from 'express'
import { authenticate, register } from '../services/authService.js' 
import { checkUser } from '../middlewares/checkUser.js'
import { ArticleModel } from '../models/ArticleModel.js'
import { verifyToken } from '../middlewares/verifyToken.js'
import { config } from 'dotenv'
export const userRoute=exp.Router()
config()

//Register user
userRoute.post('/users',async(req,res)=>{
    //get user obj from req
    let userObj=req.body
    //call register
    const newUserObj=await register({...userObj,role:"USER"})
    //send res
    res.status(200).json({message:"user created",payload:newUserObj})
})


//Read all articles(protected route)
userRoute.get('/articles/:id',verifyToken,checkUser,async(req,res)=>{
    //get the article which are isActive
    let articles=await ArticleModel.find({isArticleActive:true}).populate("author","firstName email")
    //send res
    res.status(200).json({message:"Articles fetched successfully",payload:articles})
})



//add comment to an article(protected route)
userRoute.post('/articles/comment', checkUser, async (req, res) => {
let { articleId, comment } = req.body;
let user=req.userId
let article = await ArticleModel.findById(articleId);
if (!article) {
return res.status(404).json({ message: "Article not found" });
} 
article.comments.push({
user,
comment});  
await article.save();
res.status(200).json({message: "Commented successfully",payload: article.comments})
})