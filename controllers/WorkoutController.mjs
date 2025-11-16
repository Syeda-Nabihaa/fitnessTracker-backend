import WorkoutModel from "../model/WorkoutModel.mjs";

const createWorkout = async (req, res) => {
    try {
        const { date, category, exercises } = req.body;

        const newWorkout = await WorkoutModel.create({
            userId: req.user.id,
            date,
            category, exercises
        })
        res.status(200).json({ message: "Workout Created", workout: newWorkout })
    } catch (error) {
        res.status(500).json({ message: "Error creating workout", error });
    }
}

const getAllworkouts = async (req, res) => {
    try {
        const workouts = await WorkoutModel.find({ userId: req.user.id }).sort({ created: -1 })
        res.status(200).json({ workouts });
    } catch (error) {
        res.status(500).json({ message: "Error fetching workouts", error });
    }

}
const getWorkoutById = async (req, res) => {
    try {
        const { id } = req.params
        const workout = await WorkoutModel.findById(id)
        if (!workout) {
            res.status(404).json({ message: "No workout found" })
        } else {
            res.status(200).json({ workout });
        }
    } catch (error) {
        res.status(500).json(error.message);

    }

}

    const updateWorkout = async (req, res) => {
        try {
            const { id } = req.params
            const updatedWorkout = await WorkoutModel.findOneAndUpdate({
                _id: id, userId: req.user.id
            },
                req.body,
                { new: true }

            );

            if (!updatedWorkout) {
                return res.status(404).json({ message: "Workout not found or unauthorized" });
            }
            res.status(200).json({ message: "Workout Updated", updatedWorkout });

        } catch (error) {
            res.status(500).json(error.message);

        }

    }
const deleteWorkout = async (req, res) => {
    try {
        const { id } = req.params;

        const deleteWorkout = await WorkoutModel.findOneAndDelete({
            _id: id, userId: req.user.id
        })
        res.status(200).json({ message: "Workout Deleted", deleteWorkout });
    } catch (error) {
        res.status(500).json({ message: "Error deleting workout", error });

    }
}
const WorkoutController = {
    createWorkout,
    getAllworkouts,
    getWorkoutById,
    updateWorkout,
    deleteWorkout
}

export default WorkoutController