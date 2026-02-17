const user = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')

const registerUser = async (req, res) => {
    try {
        const inputData = req.body;
        if (!inputData) {
            return res.json({
                status_code: 404,
                message: "You Must Fill All The Field Required To Proceed"
            })

        }
        const userExist = await user.findOne({

            email: inputData.email,
            mobile_no: inputData.mobile_no,
            password: inputData.password
        });
        if (userExist) {
            return res.json({
                status_code: 400,
                message: "You are Already Registered. Thank you!"
            })
        }
        //hash

        const salt = 10;
        const hash = bcrypt.hashSync(inputData.password, salt);

        const newData = {
            ...inputData, password: hash
        };

        const Checkuser = await user.create(newData);
        res.json({
            status_code: 201,
            message: "Your are Successfully Registered. Congratulation!!",
            inputData
        })

    } catch (error) {
        res.json({
            status_code: 500,
            message: "Internal server Error"
        })
        console.log(error)
    }
}

const loginUser = async (req, res) => {
    try {
        const inputData = req.body;

    const login = await user.findOne({
        email: inputData.email,
       
    })
    if (!login) {
        return res.json({
            status_code: 401,
            message: "Invalid Credentials"
        })
    }
    const isMatch = bcrypt.compareSync(inputData.password, login.password);
    console.log(isMatch)
    if (!isMatch) {
        return res.json({
            status_code: 401,
            message: "Invalid Credentials"
        })
        
    }
    //generating token
     const token = jwt.sign(
            { id: login._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );
    return res.json({
        status_code:200,
        message:"Welcome Back!! You Are Successfully Login"
    })

    } catch (error) {
        console.log(error)
        return res.json({
            status_code:500,
            message:"Internal Server Error"
        })
        
    }
}

const updateUser = async (req,res) => {
    try {
        const inputData = req.body;
        const id = req.params.id;

        const update = await user.findByIdAndUpdate(id,inputData, {new:true , runValidators:true})
          return res.status(200).json({ message: " Congratulation!! Your Profile Updated Successfully", data:update });


    } catch (error) {
        console.log(error);
        
         return res.json({
            status_code:500,
            message:"Internal Server Error"
        })
    }
}

const deleteUser = async (req,res) => {
    try {
        const id = req.params.id;

        const deleteuser = await user.findByIdAndDelete(id)
        if(deleteUser){
          return res.status(200).json({ message: "Your Profile Deleted Successfully" });

        }else{
          return res.status(40).j4son({ message: "Your Profile Deleted UnSuccessfully" });

        }


    } catch (error) {
        console.log(error);
        
         return res.json({
            status_code:500,
            message:"Internal Server Error"
        })
    }
}
module.exports = { registerUser, loginUser, updateUser, deleteUser };