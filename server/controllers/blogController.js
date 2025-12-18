import fs from 'fs'
import imagekit from '../configs/imageKit.js';

import Blog from '../models/Blog.js';
import Comment from '../models/Comment.js'
import main from '../configs/gemini.js';

//for adding a new blog

 export const addBlog = async(req,res)=>{
    try{

         // Debug: log what we received 
       const  {title ,subTitle,description, category, isPublished  } = JSON.parse(req.body.blog)
       const imageFile = req.file;

       //check if all are present or not 
       if(!title || !description || !category || !imageFile){
        return res.json({success : false , message : "Missing required feilds "})
       }
       
       const fileBuffer = fs.readFileSync(imageFile.path)

       //upload image to imagekit
       const response = await imagekit.upload({
        file : fileBuffer,
        fileName : imageFile.originalname,
        folder : "/blogs"

       })
       //optimization through imagekit URL transformation
       const optimizedImageUrl = imagekit.url({
        path : response.filePath,
        transformation : [
            {quality : 'auto'},  //Auto compression
            {format : 'webp'},   //Convert to modern format
            {width : '1280'}     //Width resizing
        ]
       })
       const image = optimizedImageUrl;

       //store to mongoDB 
       await Blog.create({title,subTitle,description,category,image,isPublished})

       res.json({success : true, message : "The blog added sucessfully"})
    }
    catch(error){
       res.json( {success : false, message : error.message})
    }

}

//list all blogs
export const getAllBlogs = async(req,res)=>{
   try {
     const blogs =  await Blog.find({isPublished:true})
     res.json ({success : true, blogs})
   } catch (error) {

       res.json( {success : false, message : error.message})
     
   }
}

//individual blogs
export const getBlogById = async(req,res)=>{
   try {
      const {blogId} = req.params;
      const blog = await Blog.findById(blogId)
      if(!blog){
         return res.json({success:false , message:"The blog not Founded"})
      }
      res.json({success : true, blog})
   } catch (error) {
            res.json( {success : false, message : error.message})
   }
}

//delete blog
export const deleteBlogById = async(req,res)=>{
   try {
      const {id}= req.body;
      await Blog.findByIdAndDelete(id)

      //to delete associated comment with the blog
      await Comment.deleteMany({blog : id})

      res.json({success:true , message:"Blog deleted successfully"})
   } catch (error) {
      res.json( {success : false, message : error.message}) 
   }
}

//togglePublished
export const togglePublish = async(req,res)=>{
   try {
      const {id} = req.body;
      const blog = await Blog.findById(id);
      // if the blog is published then set it to notPublished
      blog.isPublished = !blog.isPublished;
      //update in the database
      await blog.save();
      res.json({success: true, message:'Blog status updated'})
   } catch (error) {
         res.json( {success : false, message : error.message}) 
   }
}

//add Comment

export const addComment = async(req,res)=>{
   try {
      const {blog, name , content} = req.body;
      await Comment.create({blog,name,content});
      res.json({success : true , message : "Comment added for review"})
   } catch (error) {
      res.json( {success : false, message : error.message})
   }
}
  
export const getBlogComments = async(req,res)=>{
   try {
      //get blogCommmnet according to the date for individual blog
      const{blogId} = req.body;
     const comments =  await Comment.find({blog : blogId , isApproved : true}).sort({createdAt :-1})
     res.json({success : true, comments})
   } catch (error) {
      res.json( {success : false, message : error.message})
   }
}

export const generateContent = async(req,res)=>{
   try {
      const {prompt} = req.body;
      const content = await main(prompt + 'Generate a blog content for this topic in simple text format');
      res.json({success : true, content})


   } catch (error) {
      res.json({success:false,message : error.message})
   }
}
