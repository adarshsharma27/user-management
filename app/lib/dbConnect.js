import mongoose from 'mongoose'
export const dbConnect=async()=>{
    try{
        console.log("DB function called");
        await mongoose.connect(`mongodb+srv://sabkabasar_db_user:8Yw0OGPS1hnO0BHE@cluster0.pog7jqc.mongodb.net/usersmangement`)
        mongoose.connection.on('connected',()=>{
            console.log("Database connected successfully..")
        });
        mongoose.connection.on('error',()=>{
            console.log("Error  in connecting db")
        });
console.log("Database connected successfully..")
    }
    catch(error){
        console.log(`Error in connecting with db ${error.message}`)
        process.exit();
    }
}
