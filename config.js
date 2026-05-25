import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(           
       "mongodb+srv://vaishalipipavat63_db_user:Vaishali02@cluster0.vxyd0pu.mongodb.net/?appName=Cluster0",
    );
    console.log("MongoDB Connected");
  } catch (error) {
    console.log(error);
  }
};

export default connectDB;
