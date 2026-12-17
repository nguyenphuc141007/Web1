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
import { VideoGuideSection } from "./components/VideoGuideSection";
import { WorkshopAndRoadmapSection } from "./components/WorkshopAndRoadmapSection";
import { getRecipeById, Recipe } from "./data/menuData";
import { FeedbackEntry, useMealPlannerStorage } from "./hooks/useMealPlannerStorage";
import { createSharedFeedback, fetchSharedFeedback, isSupabaseConfigured } from "./lib/supabaseApi";
import { initAnalytics, trackEvent } from "./utils/analytics";

export function App() {
  const {
    state: plannerState,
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
  } = useMealPlannerStorage();

  const [selectedWeek, setSelectedWeek] = useState<1 | 2 | 3 | 4>(1);
  const [activeDay, setActiveDay] = useState<number>(1);
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);
  const [shoppingDrawerOpen, setShoppingDrawerOpen] = useState<boolean>(false);
  const [sharedFeedback, setSharedFeedback] = useState<FeedbackEntry[]>([]);
  const [feedbackLoading, setFeedbackLoading] = useState<boolean>(isSupabaseConfigured);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let cancelled = false;

    fetchSharedFeedback(12)
      .then((rows) => {
        if (!cancelled) setSharedFeedback(rows);
      })
      .catch(() => {
        // Keep empty list if network/CORS fails temporarily
      })
      .finally(() => {
        if (!cancelled) setFeedbackLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const shoppingItemCount = useMemo(() => {
    const excludedSet = new Set(plannerState.excludedIngredients);
    const unique = new Set<string>();
    plannerState.shoppingRecipeIds.forEach((recipeId) => {
      getRecipeById(recipeId).ingredients.forEach((ing) => {
        if (!excludedSet.has(ing)) {
          unique.add(ing);
        }
      });
    });
    plannerState.customShoppingItems.forEach((item) => unique.add(item));
    return unique.size;
  }, [
    plannerState.shoppingRecipeIds,
    plannerState.excludedIngredients,
    plannerState.customShoppingItems,
  ]);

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

  const handleAddFeedback = async (rating: number, comment: string) => {
    if (!isSupabaseConfigured) {
      addFeedback(rating, comment);
      return;
    }

    const created = await createSharedFeedback(rating, comment);
    setSharedFeedback((prev) => [created, ...prev].slice(0, 12));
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

        <main id="main-content">
          <HeroSection />

          <VideoGuideSection onOpenShoppingList={() => setShoppingDrawerOpen(true)} />

          <TodayMenuSection
            favorites={plannerState.favorites}
            shoppingRecipeIds={plannerState.shoppingRecipeIds}
            onToggleFavorite={handleToggleFavorite}
            onToggleShoppingRecipe={toggleShoppingRecipe}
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
            shoppingRecipeIds={plannerState.shoppingRecipeIds}
            onCustomizeMeal={setCustomMeal}
            onResetDayPlan={resetDayPlan}
            onToggleFavorite={handleToggleFavorite}
            onToggleShoppingRecipe={toggleShoppingRecipe}
            onAddShoppingRecipes={addShoppingRecipes}
            onOpenRecipe={handleOpenRecipe}
            onOpenShoppingList={() => setShoppingDrawerOpen(true)}
          />

          <SmartRecipeFinderSection
            activeDay={activeDay}
            favorites={plannerState.favorites}
            shoppingRecipeIds={plannerState.shoppingRecipeIds}
            onlyFavorites={onlyFavorites}
            onToggleOnlyFavorites={() => setOnlyFavorites((prev) => !prev)}
            onToggleFavorite={handleToggleFavorite}
            onToggleShoppingRecipe={toggleShoppingRecipe}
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
            feedbackList={isSupabaseConfigured ? sharedFeedback : plannerState.feedbackList}
            feedbackLoading={feedbackLoading}
            isCloudConnected={isSupabaseConfigured}
            onAddFeedback={handleAddFeedback}
          />
        </main>

        <TeamAndFooter />

        <RecipeModal
          recipe={activeRecipe}
          activeDay={activeDay}
          isFavorite={activeRecipe ? plannerState.favorites.includes(activeRecipe.id) : false}
          inShoppingList={
            activeRecipe ? plannerState.shoppingRecipeIds.includes(activeRecipe.id) : false
          }
          onToggleFavorite={handleToggleFavorite}
          onToggleShoppingRecipe={toggleShoppingRecipe}
          onAssignToDay={setCustomMeal}
          onClose={() => setActiveRecipe(null)}
        />

        <ShoppingListDrawer
          open={shoppingDrawerOpen}
          onClose={() => setShoppingDrawerOpen(false)}
          activeDay={activeDay}
          selectedWeek={selectedWeek}
          customPlan={plannerState.customPlan}
          shoppingRecipeIds={plannerState.shoppingRecipeIds}
          excludedIngredients={plannerState.excludedIngredients}
          checkedIngredients={plannerState.checkedIngredients}
          customShoppingItems={plannerState.customShoppingItems}
          onAddShoppingRecipes={addShoppingRecipes}
          onRemoveShoppingRecipe={removeShoppingRecipe}
          onExcludeIngredient={excludeIngredient}
          onRestoreExcludedIngredients={restoreExcludedIngredients}
          onClearShoppingList={clearShoppingList}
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
