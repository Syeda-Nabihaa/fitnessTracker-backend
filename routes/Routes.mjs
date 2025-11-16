
import express from 'express'
import UserController from '../controllers/UserController.mjs';
import WorkoutController from '../controllers/WorkoutController.mjs';
import { addnutrition, deleteNutrition, getAllNutrition, getNutritionById } from '../controllers/NutritionController.mjs';

const router = express.Router();

//--------------------USER ROUTES -----------------------------
router
    .post('/signup', UserController.signup)
    .post('/login', UserController.login)


//--------------------WORKOUT CONTROLLER-----------------------
router.post('/addworkout', WorkoutController.createWorkout)
    .get('/workouts', WorkoutController.getAllworkouts)
    .get('/workout/:id', WorkoutController.getWorkoutById)
    .post('/workout/:id', WorkoutController.updateWorkout)
    .delete('/workout/:id', WorkoutController.deleteWorkout)


//---------------------NUTRITION ROUTES --------------------------

router.post('/addnutrition', addnutrition)
    .get('/nutrition', getAllNutrition)
    .get('/nutrition/:id', getNutritionById)
    .delete('/nutrition/:id', deleteNutrition)



export default router