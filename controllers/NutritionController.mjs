import NutritionModel from "../model/NutritionModel.mjs";

export const addnutrition = async (req, res) => {
    try {
        const { date, mealType, item } = req.body;
        let nutrition = await NutritionModel.findOne({ userId: req.user.id, date })
        if (!nutrition) {
            nutrition = await NutritionModel.create({
                userId: req.user.id,
                date,
                meals: [{ mealType, items: [item] }]
                //Create the meals array with one meal inside it, and that meal contains one food item.
                // Nutrition (per day)
                //  └── meals (array)
                //       ├── breakfast → items → egg, toast, tea
                //       ├── lunch → items → rice, chicken, salad
                //       └── snacks → items → peanuts


            })
        } else {
            //We check whether this meal type is already inside the document.
            let meal = nutrition.meals.find(m => m.mealType === mealType)
            //If the meal exists → add item to that meal
            //If "breakfast" already exists, we simply append the new food item to it.
            if (meal) {
                meal.items.push(item);
            } else {
                //If meal does not exist → create new meal section
                nutrition.meals.push({ mealType, items: [item] });
            }
            await nutrition.save();
            res.status(201).json({ message: "Nutrition logged successfully", nutrition });
        }
    } catch (error) {

        res.status(500).json({ message: error.message });
    }

}

export const getAllNutrition = async (req, res) => {
    try {
        const nutrition = await NutritionModel.find({ userId: req.user.id })
        res.status(200).json({ nutrition })
    } catch (error) {
        res.status(500).json({ message: "Error fetching nutrition", error });
    }

}

export const getNutritionById = async (req, res) => {
    try {
        const { id } = req.params;
        const nutrition = await NutritionModel.findById(id);
        if (!nutrition) {
            res.status(404).json({ message: "No nutrtion found" })

        }
        else {
            res.status(200).json({ nutrition });

        }
    } catch (error) {
        res.status(500).json(error.message);
    }

}

export const deleteNutrition = async (req, res) => {
    try {
        const { id } = req.params;
        const nutrition = await NutritionModel.findByIdAndDelete({
            _id: id, userId: req.user.id
        })
        res.status(200).json({ message: "nutrition Deleted", nutrition });

    } catch (error) {
        res.status(500).json(error.message);

    }

}
// export const deleteNutritionItem = async (req, res) => {
//     try {
//         const { name, quantity, calories, protein, carbs, fats } = req.body
//         const { id } = req.params;
//         const deleteItem = await NutritionModel.findByIdAndDelete({
//             _id: id, userId: req.user.id

//         },
//             name, quantity, calories, protein, carbs, fats


//         )
//         if (deleteItem) {
//             res.status(200).json({ message: "nutrition item delete", deleteItem });

//         }
//     } catch (error) {
//         res.status(500).json(error.message);
//     }

// }
export const deleteMealByType = async (nutritionId, mealId) => {
  try {
    await NutritionModel.updateOne(
      { _id: nutritionId },
      { $pull: { mealType: { _id: mealId } } }
    );
    console.log("Meal deleted successfully");
  } catch (error) {
    console.error(error);
  }
};

