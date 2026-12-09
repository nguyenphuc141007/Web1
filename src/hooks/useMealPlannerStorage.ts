import { useCallback, useEffect, useState } from "react";
import { MealType } from "../data/menuData";

export interface FeedbackEntry {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface MealPlannerStorageState {
  favorites: string[];
  customPlan: Record<string, string>;
  checkedIngredients: Record<string, boolean>;
  customShoppingItems: string[];
  nutritionChecklist: Record<string, boolean>;
  feedbackList: FeedbackEntry[];
}

const STORAGE_KEY = "n3b-planner-v1";

const defaultState: MealPlannerStorageState = {
  favorites: [],
  customPlan: {},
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
      customPlan: parsed.customPlan && typeof parsed.customPlan === "object" ? parsed.customPlan : {},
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
    setState((prev) => ({
      ...prev,
      customShoppingItems: prev.customShoppingItems.filter((entry) => entry !== item),
    }));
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
    toggleIngredient,
    addCustomShoppingItem,
    removeCustomShoppingItem,
    clearCheckedIngredients,
    toggleNutritionCheck,
    addFeedback,
  };
}
