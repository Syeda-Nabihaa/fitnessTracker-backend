import mongoose from "mongoose";

const exerciseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    sets: { type: Number, required: false },
    reps: { type: Number, required: false },
    weight: { type: String, required: false },
    notes: { type: String }
})

const workoutScheme = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    date: { type: String, required: true },
    category: { type: String, required: true },
    exercises: [exerciseSchema]

},{ timestamps: true })

export default mongoose.model('workout', workoutScheme)