import { useEffect, useMemo, useState } from "react";
import { MotionConfig } from "motion/react";
import { ChallengeScrollExpandSection } from "./components/ChallengeScrollExpandSection";
import { DishDriftShowcaseSection } from "./components/DishDriftShowcaseSection";
import { FeaturedStoriesAccordionSection } from "./components/FeaturedStoriesAccordionSection";
import { HeroSection } from "./components/HeroSection";
import { HowItWorksAndOverviewSection } from "./components/HowItWorksAndOverviewSection";
import { MealFlipCardsSection } from "./components/MealFlipCardsSection";
import { MenuExplorerSection } from "./components/MenuExplorerSection";
import { Navbar } from "./components/Navbar";
import { NutritionKnowledgeSection } from "./components/NutritionKnowledgeSection";
import { RecipeModal } from "./components/RecipeModal";
import { ShoppingListDrawer } from "./components/ShoppingListDrawer";
import { SmartRecipeFinderSection } from "./components/SmartRecipeFinderSection";
import { TeamAndFooter } from "./components/TeamAndFooter";
import { TodayMenuSection } from "./components/TodayMenuSection";
import { WorkshopAndRoadmapSection } from "./components/WorkshopAndRoadmapSection";
import { getRecipeById, MealType, Recipe, thirtyDayDefaultPlan } from "./data/menuData";
import { getSlotKey, useMealPlannerStorage } from "./hooks/useMealPlannerStorage";
import { initAnalytics, trackEvent } from "./utils/analytics";

export function App() {
  const {
    state: plannerState,
    toggleFavorite,
    setCustomMeal,
    resetDayPlan,
    toggleIngredient,
    addCustomShoppingItem,
    removeCustomShoppingItem,
    clearCheckedIngredients,
    toggleNutritionCheck,
    addFeedback,
  } = useMealPlannerStorage();

  const [selectedWeek, setSelectedWeek] = useState<1 | 2 | 3 | 4>(1);
  const [activeDay, setActiveDay] = useState<number>(1);
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);
  const [shoppingDrawerOpen, setShoppingDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    initAnalytics();
  }, []);

  const shoppingItemCount = useMemo(() => {
    const slot = thirtyDayDefaultPlan.find((d) => d.day === activeDay) ?? thirtyDayDefaultPlan[0];
    const unique = new Set<string>();
    const mealTypes: MealType[] = ["sang", "trua", "toi"];
    mealTypes.forEach((type) => {
      const id =
        plannerState.customPlan[getSlotKey(slot.day, type)] ?? slot.defaultRecipeIds[type];
      getRecipeById(id).ingredients.forEach((ing) => unique.add(ing));
    });
    plannerState.customShoppingItems.forEach((item) => unique.add(item));
    return unique.size;
  }, [activeDay, plannerState.customPlan, plannerState.customShoppingItems]);

  const handleOpenRecipe = (recipe: Recipe) => {
    setActiveRecipe(recipe);
    trackEvent("view_recipe", {
      recipe_id: recipe.id,
      recipe_name: recipe.name,
    });
  };

  const handleToggleFavorite = (recipeId: string) => {
    toggleFavorite(recipeId);
    trackEvent("toggle_favorite", { recipe_id: recipeId });
  };

  const handleJumpToFavorites = () => {
    setOnlyFavorites(true);
    const el = document.getElementById("cong-thuc");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-[#fbf9f6] text-[#000000]">
        <Navbar
          favoriteCount={plannerState.favorites.length}
          shoppingItemCount={shoppingItemCount}
          onOpenShoppingList={() => setShoppingDrawerOpen(true)}
          onJumpToFavorites={handleJumpToFavorites}
        />

        <main>
          <HeroSection />

          <TodayMenuSection
            favorites={plannerState.favorites}
            onToggleFavorite={handleToggleFavorite}
            onOpenRecipe={handleOpenRecipe}
          />

          <DishDriftShowcaseSection onOpenRecipe={handleOpenRecipe} />

          <MenuExplorerSection
            selectedWeek={selectedWeek}
            activeDay={activeDay}
            onSelectWeek={setSelectedWeek}
            onSelectDay={setActiveDay}
            customPlan={plannerState.customPlan}
            favorites={plannerState.favorites}
            onCustomizeMeal={setCustomMeal}
            onResetDayPlan={resetDayPlan}
            onToggleFavorite={handleToggleFavorite}
            onOpenRecipe={handleOpenRecipe}
            onOpenShoppingList={() => setShoppingDrawerOpen(true)}
          />

          <SmartRecipeFinderSection
            activeDay={activeDay}
            favorites={plannerState.favorites}
            onlyFavorites={onlyFavorites}
            onToggleOnlyFavorites={() => setOnlyFavorites((prev) => !prev)}
            onToggleFavorite={handleToggleFavorite}
            onOpenRecipe={handleOpenRecipe}
            onAssignToActiveDay={setCustomMeal}
          />

          <FeaturedStoriesAccordionSection onOpenRecipe={handleOpenRecipe} />

          <HowItWorksAndOverviewSection />

          <MealFlipCardsSection onOpenRecipe={handleOpenRecipe} />

          <NutritionKnowledgeSection
            checkedItems={plannerState.nutritionChecklist}
            onToggleCheck={toggleNutritionCheck}
          />

          <ChallengeScrollExpandSection />

          <WorkshopAndRoadmapSection
            feedbackList={plannerState.feedbackList}
            onAddFeedback={addFeedback}
          />
        </main>

        <TeamAndFooter />

        <RecipeModal
          recipe={activeRecipe}
          activeDay={activeDay}
          isFavorite={activeRecipe ? plannerState.favorites.includes(activeRecipe.id) : false}
          onToggleFavorite={handleToggleFavorite}
          onAssignToDay={setCustomMeal}
          onClose={() => setActiveRecipe(null)}
        />

        <ShoppingListDrawer
          open={shoppingDrawerOpen}
          onClose={() => setShoppingDrawerOpen(false)}
          activeDay={activeDay}
          selectedWeek={selectedWeek}
          customPlan={plannerState.customPlan}
          checkedIngredients={plannerState.checkedIngredients}
          customShoppingItems={plannerState.customShoppingItems}
          onToggleIngredient={toggleIngredient}
          onAddCustomItem={addCustomShoppingItem}
          onRemoveCustomItem={removeCustomShoppingItem}
          onClearChecked={clearCheckedIngredients}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
