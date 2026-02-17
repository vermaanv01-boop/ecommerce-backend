const mongoose= require('mongoose')
const {configDotenv} = require('dotenv')

configDotenv();

const URL =process.env.DB_URL;

const connectDB = async () => {
    try {
        const db= await  mongoose.connect(URL);
    } catch (error) {
        console.log(`DB connected`,error)
    }
}

module.exports = connectDB;