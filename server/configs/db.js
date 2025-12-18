import mongoose from "mongoose";

const connectDB = async()=>{
    try{
          mongoose.connection.on('connected', ()=>
             console.log("The database connected")
        )
       await mongoose.connect(`${process.env.MONGODB_URL}/BLOGHUB`)
    }
    catch(error){
          console.log(error.message)
    }
}

export default connectDB;