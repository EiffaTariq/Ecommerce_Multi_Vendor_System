import mongoose from 'mongoose';

const connectDb = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL,{
            // useNewUrlParser: true,
            // useUnifiedTopology: true,
            dbName: "EcommerceVendorDb",

        });
        console.log("mongo db connected");
    }
    catch(error){
        console.error('Some error occured while connecting to mongodb',error.message);
        throw error;
    }
};

export default connectDb;