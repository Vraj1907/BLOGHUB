 import express from 'express'
import { addBlog, addComment, deleteBlogById, generateContent, getAllBlogs, getBlogById, getBlogComments, togglePublish } from '../controllers/blogController.js'
import upload from '../middleware/multer.js'
import auth from '../middleware/auth.js'


 const blogRouter = express.Router()

 
//
//upload is the multer for image upload/parse & auth is for only login user can add the blog
 blogRouter.post('/add', auth, upload.single('image') ,  addBlog)
 blogRouter.get('/all',getAllBlogs)
 blogRouter.get('/:blogId',getBlogById)
 blogRouter.post('/delete',deleteBlogById)
 blogRouter.post('/toggle-publish',togglePublish)  

 //for comments
 blogRouter.post("/add-comment",addComment);
 blogRouter.post("/comments",getBlogComments);

 //AI
 blogRouter.post("/generate",auth,generateContent)
 export default blogRouter;