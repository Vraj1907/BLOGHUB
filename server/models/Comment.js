import mongoose  from "mongoose";

const commentSchema = new mongoose.Schema({
       blog:{
        //means this field stores a MongoDB ObjectId (a reference id), not a plain string or number.
        type : mongoose.Schema.Types.ObjectId,
        //tells Mongoose this ObjectId refers to documents in the "blog" model/collection. It enables populate() to replace the id with the referenced blog document.
        ref:'blog',
        required : true
      },
      name:{
         type : String,
         required : true
      },
      content:{
          type : String,
         required : true
      },
       isApproved : {
        type: Boolean,
        default : false
    }

  // it is for to display the time 
},{timestamps : true})

const Comment = mongoose.model("Comment",commentSchema);

export default Comment;



