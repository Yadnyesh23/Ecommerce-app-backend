import mongoose from "mongoose";

const connectDB = async() => {
    try {
        const connectionInstance = await mongoose.connect(process.env.MONGODB_URI)
        console.log(`Database connected successfully ! \n DB Host : ${connectionInstance.connection.host} \n DB Name : ${connectionInstance.connection.name}`);
        
    } catch (error) {
        console.log(`Database connection error : `, error.message);
        throw new ApiError(500, 'Database connection error.')
    }
}

export default connectDB;