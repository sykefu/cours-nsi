// Imports
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = require('express').Router();
let User = require('../models/user.model');
//Routes
router.post('/signup', async (req, res) =>{
    try{
        const {username, password} = req.body;

        //Validation
        if (!username || !password){
            return res.status(400).json('Please enter all fields.');
        }

        const existingUser = await User.findOne({username});
        if(existingUser){
            return res.status(400).json('User already exists.');
        }

        //Creation
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({username, password: hashedPassword, isAdmin: false})
        await newUser.save()

        res.status(201).json('User registered !')
    }catch(err){
        res.status(400).json('Error: '+err);
    }

});

module.exports = router;