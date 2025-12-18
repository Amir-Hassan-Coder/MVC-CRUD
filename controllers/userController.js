import User from "../models/userModel.js"

export const testUser = (req,res)=>{
     res.send("User Route is Working")
}

// Read Api 
export const allUser = async(req,res)=>{
   try {
    const user = await User.find();
    res.status(200).send(user)
   } catch (error) {
    console.log(error.message);
   }
}

// post / create Api / create user 
export const createUser = async (req,res)=>{
  try{
    let bodyData = req.body;
    console.log(bodyData);
    
  const user = await User.create(bodyData);
  res.status(200).send(user)
  }catch(error){
    res.status(500).send(error.message)
  }
}


// Update users Api 
export const UpdateUser = async(req,res)=>{
   const userId = req.params.id;
   const updateUser = await User.findByIdAndUpdate(
    userId,
    req.body,
    {new:true}
   );

   res.status(200).send("User Updated " , updateUser)

}
export const deleteUser = async (req,res)=>{
    const userId = req.params.id;

    await User.findByIdAndDelete(userId)

    res.status(200).send('USer Deleted Sucssecfully');
}
