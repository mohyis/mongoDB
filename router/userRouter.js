const router = require('express').Router();
const { signUp, getUser, getAllUser, updateUser, deleteUser } = require('../controller/userController');
router.post('/register', signUp)
router.get('/getUser/:id', getUser)
router.get('/getall', getAllUser)
router.put('/updateUser/:id', updateUser)
router.delete('/deleteUser/:id', deleteUser)



module.exports = router