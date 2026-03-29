const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://mohyis:eniola007@cluster0.gibkobp.mongodb.net/').then(()=>{
    console.log('database connected successfully')
}).catch((error)=>{
    console.log(error.message);
    
})

module.exports = mongoose