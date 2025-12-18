import express from 'express'
import { allUser, createUser, deleteUser, testUser, UpdateUser } from '../controllers/userController.js';

const router = express.Router();

router.get('/test',testUser)

router.get('/all',allUser)

router.post('/create',createUser)
router.put('/update/:id',UpdateUser)

router.delete('/delete/:id',deleteUser);


export default router