import exp from 'express'
import { register,authenticate} from '../services/authService.js'
import { config } from 'dotenv'
import { UserTypeModel } from '../models/UserModel.js'
import { ArticleModel } from '../models/ArticleModel.js'
import { checkAuthor } from '../middlewares/checkAuthor.js'
import { verifyToken } from '../middlewares/verifyToken.js'
config()
export const authorRoute=exp.Router()


//Register author(public)
authorRoute.post('/users',async(req,res)=>{
    //get user obj from req
    let userObj=req.body
    //call register
    const newUserObj=await register({...userObj,role:"AUTHOR"})
    //send res
    res.status(200).json({message:"author created",payload:newUserObj})
})



//Create Article(protected route)
authorRoute.post('/articles',verifyToken,checkAuthor, async (req, res) => {
      // get article from req
      const articleObj = req.body;
      // create article document
      const newArticleDoc = new ArticleModel(articleObj);
      // save article
      const createdArticle = await newArticleDoc.save();
      // send response
      res.status(200).json({
        message: "Article created",
        payload: createdArticle
      })
    })


//Read articles of author(protected route)
authorRoute.get("/articles/:authorId",verifyToken,checkAuthor,async(req,res)=>{
    //get author id
    let aid=req.params.authorId
      //read the article by this author which are active
      let articles=await ArticleModel.find({author:aid,isArticleActive:true}).populate("author","firstName email")
      //send res
      res.status(200).json({message:"Article found",payload:articles})
})

//edit article(protected route)
authorRoute.put("/articles",verifyToken,async(req,res)=>{
    //get modified article from req
    let {articleId,title,category,content}=req.body;
    let authorId=req.body.author
    //find article
    let articleofDB = await ArticleModel.findOne({ _id: articleId, author: authorId });
    if(!articleofDB){
        return res.status(401).json({message:"Article not found"})
    }
    //update the article
    let latestArticle=await ArticleModel.findByIdAndUpdate(articleId,
        {
            $set:{title,category,content},
        },
        {new:true})
    //send res
    res.status(200).json({message:"Article updated",payload:latestArticle})
})

//delete (soft delete) of articles (protected route)
authorRoute.put('/articles/delete',verifyToken,async(req,res)=>{
    //get article id and author id
    let articleId=req.body.article
    let authorId=req.body.author
    //find the article
    let articleofDB=await ArticleModel.findOne({_id:articleId,author:authorId})
    if(!articleofDB){
        return res.status(401).json({message:"Article not found"})
    }
    //soft delete the article
    await ArticleModel.findByIdAndUpdate(articleId,
        {
            $set:{isArticleActive:false}
        })
    //send res
    res.status(200).json({message:"Article deleted"})
})

