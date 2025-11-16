import mongoose from "mongoose";

const fooditemScheme = new mongoose.Schema({
    name: { type: String, required: true },
    quantity: { type: String, required: true }, // e.g. "2 eggs" / "1 cup"
    calories: { type: Number, required: true },
    protein: { type: Number, default: 0 },
    carbs: { type: Number, default: 0 },
    fats: { type: Number, default: 0 }
})

const mealSchema = new mongoose.Schema({
    mealType: {
        type: String,
        enum: ["breakfast", "lunch", "dinner", "snacks"],
        required: true
    },
    items: [fooditemScheme]
})

const nutritionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    date: { type: String, required: true }, // "YYYY-MM-DD"
    meals: [mealSchema],
}, { timestamps: true });

export default mongoose.model("nutrition", nutritionSchema);


