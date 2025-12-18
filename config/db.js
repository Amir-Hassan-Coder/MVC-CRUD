import mongoose from "mongoose";

const connectDB = async ()=>{
    try{
        await mongoose.connect('mongodb://localhost:27017/backendDB');
        console.log("database connected sucssesfuly ✔️  ✔️  😎 😉 ");
        
    }catch(error){
        console.log("database connection faild ✂️😒" , error );
        
    }
}

export default connectDB