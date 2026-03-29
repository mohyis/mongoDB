const userModel = require('../models/userModels');
const bcrypt = require('bcrypt');
const sendMail = require('../utils/nodemailer');
const html = require('../html/html')

exports.signUp = async(req,res)=>{
    try {
        const OTP = Math.floor(Math.random()* 1e4)

        const {fullName, email, phoneNumber, password} = req.body

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt)

        const signup = await userModel.create({
            fullName, 
            email,
            phoneNumber,
            password: hashedPassword
        })

        const emailOptions = {
            email: signup.email,
            subject: 'Welcome To The Curve Africa',
            html: html(signup, OTP)
        }

        await sendMail(emailOptions);

        res.status(201).json({
            message: 'user created',
            signup
        })

        
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.getAllUser = async(req,res)=>{
    try {
        const allUsers = await userModel.find()

        res.status(200).json({
            message: 'users found',
            allUsers
        })
    } catch (error) {
        res.status(500).json({
            message: error.messsage
        })
    }
};

exports.getUser = async(req,res)=>{
    try {
        const {id} = req.params
        
        const user = await userModel.findById(id)

        if(!user){
            return res.status(404).json({
                message: 'user not found'
            })
        }

        res.status(200).json({
            message: 'user found',
            user

        })
    } catch (error) {
        res.status(500).json({
            message: error.messsage
        })
    }
};

exports.updateUser = async(req,res)=>{
    try {
         const {id} = req.params
          const {fullName, email, phoneNumber, password} = req.body

         const update = {
            fullName, 
            email,
            phoneNumber,
            password
         }
        const user = await userModel.findByIdAndUpdate(id, update, {new: true})

        if(!user){
            return res.status(404).json({
                message: 'user not found'
            })
        }

        res.status(200).json({
            message: 'user updated',
            user

            })
        
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.deleteUser = async(req, res)=>{
    try {
         const {id} = req.params
        
        const user = await userModel.findByIdAndDelete(id)

        if(!user){
            return res.status(404).json({
                message: 'user not found'
            })
        }

        res.status(200).json({
            message: 'user deleted'

        })
    } catch (error) {
         res.status(500).json({
            message: error.message
        })
    }
};