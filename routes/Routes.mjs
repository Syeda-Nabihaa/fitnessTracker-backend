
import express from 'express'
import UserController from '../controllers/UserController.mjs';
import WorkoutController from '../controllers/WorkoutController.mjs';
import { addnutrition, deleteNutrition, getAllNutrition, getNutritionById } from '../controllers/NutritionController.mjs';
import { auth } from '../middlewares/auth.mjs';

const router = express.Router();

//--------------------USER ROUTES -----------------------------
router
    .post('/signup', UserController.signup)
    .post('/login', UserController.login)


//--------------------WORKOUT CONTROLLER-----------------------
router.post('/addworkout', auth, WorkoutController.createWorkout)
    .get('/workouts', auth, WorkoutController.getAllworkouts)
    .get('/workout/:id',auth, WorkoutController.getWorkoutById)
    .post('/workout/:id',auth, WorkoutController.updateWorkout)
    .delete('/workout/:id',auth, WorkoutController.deleteWorkout)


//---------------------NUTRITION ROUTES --------------------------

router.post('/addnutrition',auth, addnutrition)
    .get('/nutrition',auth, getAllNutrition)
    .get('/nutrition/:id',auth, getNutritionById)
    .delete('/nutrition/:id',auth, deleteNutrition)



export default router