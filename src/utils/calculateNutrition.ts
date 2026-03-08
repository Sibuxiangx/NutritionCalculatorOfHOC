import { nutritionDB, cookingMethodAdjustments } from '../data/nutritionDB';
import type { Recipe } from '../data/recipes';

export interface NutritionResult {
  totalCalories: number;
  totalProtein: number;
  totalFat: number;
  totalCarbs: number;
  perServing: {
    calories: number;
    protein: number;
    fat: number;
    carbs: number;
  };
}

export function calculateRecipeNutrition(recipe: Recipe): NutritionResult {
  let rawCalories = 0;
  let rawProtein = 0;
  let rawFat = 0;
  let rawCarbs = 0;

  for (const ingredient of recipe.ingredients) {
    let nutrientInfo = nutritionDB[ingredient.name];
    
    if (!nutrientInfo) {
      const foundEntry = Object.values(nutritionDB).find(entry => 
        entry.aliases.includes(ingredient.name)
      );
      if (foundEntry) {
        nutrientInfo = foundEntry;
      }
    }

    if (!nutrientInfo) {
      console.warn(`Ingredient not found in nutritionDB: ${ingredient.name} (Recipe: ${recipe.name})`);
      continue;
    }

    const ratio = ingredient.amount / 100;
    rawCalories += ratio * nutrientInfo.caloriesPer100g;
    rawProtein += ratio * nutrientInfo.protein;
    rawFat += ratio * nutrientInfo.fat;
    rawCarbs += ratio * nutrientInfo.carbs;
  }

  const multiplier = cookingMethodAdjustments[recipe.cookingMethod]?.multiplier ?? 1;

  const totalCalories = rawCalories * multiplier;
  const totalProtein = rawProtein * multiplier;
  const totalFat = rawFat * multiplier;
  const totalCarbs = rawCarbs * multiplier;

  return {
    totalCalories,
    totalProtein,
    totalFat,
    totalCarbs,
    perServing: {
      calories: totalCalories / recipe.servings,
      protein: totalProtein / recipe.servings,
      fat: totalFat / recipe.servings,
      carbs: totalCarbs / recipe.servings,
    }
  };
}
