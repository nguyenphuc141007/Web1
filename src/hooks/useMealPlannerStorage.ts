import { useCallback, useEffect, useState } from "react";
import { getRecipeById, MealType } from "../data/menuData";

export interface FeedbackEntry {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface MealPlannerStorageState {
  favorites: string[];
  customPlan: Record<string, string>;
  shoppingRecipeIds: string[];
  excludedIngredients: string[];
  checkedIngredients: Record<string, boolean>;
  customShoppingItems: string[];
  nutritionChecklist: Record<string, boolean>;
  feedbackList: FeedbackEntry[];
}

const STORAGE_KEY = "n3b-planner-v1";

const defaultState: MealPlannerStorageState = {
  favorites: [],
  customPlan: {},
  shoppingRecipeIds: [],
  excludedIngredients: [],
  checkedIngredients: {},
  customShoppingItems: [],
  nutritionChecklist: {},
  feedbackList: [],
};

function readInitialState(): MealPlannerStorageState {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<MealPlannerStorageState>;
    return {
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      customPlan:
        parsed.customPlan && typeof parsed.customPlan === "object" ? parsed.customPlan : {},
      shoppingRecipeIds: Array.isArray(parsed.shoppingRecipeIds) ? parsed.shoppingRecipeIds : [],
      excludedIngredients: Array.isArray(parsed.excludedIngredients)
        ? parsed.excludedIngredients
        : [],
      checkedIngredients:
        parsed.checkedIngredients && typeof parsed.checkedIngredients === "object"
          ? parsed.checkedIngredients
          : {},
      customShoppingItems: Array.isArray(parsed.customShoppingItems)
        ? parsed.customShoppingItems
        : [],
      nutritionChecklist:
        parsed.nutritionChecklist && typeof parsed.nutritionChecklist === "object"
          ? parsed.nutritionChecklist
          : {},
      feedbackList: Array.isArray(parsed.feedbackList) ? parsed.feedbackList : [],
    };
  } catch {
    return defaultState;
  }
}

export function getSlotKey(day: number, mealType: MealType): string {
  return `day-${day}-${mealType}`;
}

export function useMealPlannerStorage() {
  const [state, setState] = useState<MealPlannerStorageState>(readInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota or storage errors
    }
  }, [state]);

  const toggleFavorite = useCallback((recipeId: string) => {
    setState((prev) => {
      const exists = prev.favorites.includes(recipeId);
      return {
        ...prev,
        favorites: exists
          ? prev.favorites.filter((id) => id !== recipeId)
          : [...prev.favorites, recipeId],
      };
    });
  }, []);

  const setCustomMeal = useCallback((day: number, mealType: MealType, recipeId: string) => {
    const key = getSlotKey(day, mealType);
    setState((prev) => ({
      ...prev,
      customPlan: {
        ...prev.customPlan,
        [key]: recipeId,
      },
    }));
  }, []);

  const resetDayPlan = useCallback((day: number) => {
    setState((prev) => {
      const next = { ...prev.customPlan };
      delete next[getSlotKey(day, "sang")];
      delete next[getSlotKey(day, "trua")];
      delete next[getSlotKey(day, "toi")];
      return {
        ...prev,
        customPlan: next,
      };
    });
  }, []);

  const toggleShoppingRecipe = useCallback((recipeId: string) => {
    setState((prev) => {
      const exists = prev.shoppingRecipeIds.includes(recipeId);
      if (exists) {
        const nextRecipes = prev.shoppingRecipeIds.filter((id) => id !== recipeId);
        return {
          ...prev,
          shoppingRecipeIds: nextRecipes,
          excludedIngredients: nextRecipes.length === 0 ? [] : prev.excludedIngredients,
        };
      }

      const recipeIngredients = new Set(getRecipeById(recipeId).ingredients);
      return {
        ...prev,
        shoppingRecipeIds: [...prev.shoppingRecipeIds, recipeId],
        excludedIngredients: prev.excludedIngredients.filter((ing) => !recipeIngredients.has(ing)),
      };
    });
  }, []);

  const addShoppingRecipes = useCallback((recipeIds: string[]) => {
    setState((prev) => {
      const existing = new Set(prev.shoppingRecipeIds);
      const added = recipeIds.filter((id) => !existing.has(id));
      const targetIngredients = new Set<string>();
      recipeIds.forEach((id) => {
        getRecipeById(id).ingredients.forEach((ing) => targetIngredients.add(ing));
      });

      return {
        ...prev,
        shoppingRecipeIds: [...prev.shoppingRecipeIds, ...added],
        excludedIngredients: prev.excludedIngredients.filter((ing) => !targetIngredients.has(ing)),
      };
    });
  }, []);

  const removeShoppingRecipe = useCallback((recipeId: string) => {
    setState((prev) => {
      const nextRecipes = prev.shoppingRecipeIds.filter((id) => id !== recipeId);
      return {
        ...prev,
        shoppingRecipeIds: nextRecipes,
        excludedIngredients: nextRecipes.length === 0 ? [] : prev.excludedIngredients,
      };
    });
  }, []);

  const excludeIngredient = useCallback((item: string) => {
    setState((prev) => {
      const nextChecked = { ...prev.checkedIngredients };
      delete nextChecked[item];
      if (prev.excludedIngredients.includes(item)) {
        return { ...prev, checkedIngredients: nextChecked };
      }
      return {
        ...prev,
        excludedIngredients: [...prev.excludedIngredients, item],
        checkedIngredients: nextChecked,
      };
    });
  }, []);

  const restoreExcludedIngredients = useCallback(() => {
    setState((prev) => ({
      ...prev,
      excludedIngredients: [],
    }));
  }, []);

  const clearShoppingList = useCallback(() => {
    setState((prev) => ({
      ...prev,
      shoppingRecipeIds: [],
      excludedIngredients: [],
      customShoppingItems: [],
      checkedIngredients: {},
    }));
  }, []);

  const toggleIngredient = useCallback((item: string) => {
    setState((prev) => ({
      ...prev,
      checkedIngredients: {
        ...prev.checkedIngredients,
        [item]: !prev.checkedIngredients[item],
      },
    }));
  }, []);

  const addCustomShoppingItem = useCallback((item: string) => {
    const trimmed = item.trim();
    if (!trimmed) return;
    setState((prev) => {
      if (prev.customShoppingItems.includes(trimmed)) return prev;
      return {
        ...prev,
        customShoppingItems: [...prev.customShoppingItems, trimmed],
      };
    });
  }, []);

  const removeCustomShoppingItem = useCallback((item: string) => {
    setState((prev) => {
      const nextChecked = { ...prev.checkedIngredients };
      delete nextChecked[item];
      return {
        ...prev,
        customShoppingItems: prev.customShoppingItems.filter((entry) => entry !== item),
        checkedIngredients: nextChecked,
      };
    });
  }, []);

  const clearCheckedIngredients = useCallback(() => {
    setState((prev) => ({
      ...prev,
      checkedIngredients: {},
    }));
  }, []);

  const toggleNutritionCheck = useCallback((item: string) => {
    setState((prev) => ({
      ...prev,
      nutritionChecklist: {
        ...prev.nutritionChecklist,
        [item]: !prev.nutritionChecklist[item],
      },
    }));
  }, []);

  const addFeedback = useCallback((rating: number, comment: string) => {
    const cleanComment = comment.trim();
    const entry: FeedbackEntry = {
      id: `${Date.now()}`,
      rating,
      comment: cleanComment || "Đánh giá nhanh trải nghiệm website.",
      createdAt: new Date().toLocaleDateString("vi-VN"),
    };
    setState((prev) => ({
      ...prev,
      feedbackList: [entry, ...prev.feedbackList].slice(0, 6),
    }));
  }, []);

  return {
    state,
    toggleFavorite,
    setCustomMeal,
    resetDayPlan,
    toggleShoppingRecipe,
    addShoppingRecipes,
    removeShoppingRecipe,
    excludeIngredient,
    restoreExcludedIngredients,
    clearShoppingList,
    toggleIngredient,
    addCustomShoppingItem,
    removeCustomShoppingItem,
    clearCheckedIngredients,
    toggleNutritionCheck,
    addFeedback,
  };
}
