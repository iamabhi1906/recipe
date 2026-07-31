"use client";

import React, { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import Checkbox from "@mui/material/Checkbox";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useAppDispatch, useAppSelector } from "@/src/store/hooks";
import {
  fetchRecipeDetailsThunk,
  fetchRelatedRecipesThunk,
} from "@/src/features/recipes/recipe.action";
import {
  checkIsFavoriteThunk,
  toggleFavoriteThunk,
} from "@/src/features/favorites/favorite.action";
import styles from "./recipe-detail.module.css";
import { ErrorState } from "@/src/components/common/error-state";
import { RecipeCardSkeleton } from "@/src/components/skeletons/recipe-card-skeleton";
import { RecipeCard } from "@/src/components/cards/recipe-card";
import { Recipe } from "@/src/features/recipes/recipe.types";

export default function RecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { selectedRecipe, relatedRecipes, loading, error } = useAppSelector(
    (state) => state.recipes,
  );
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const isFavorite = useAppSelector(
    (state) => !!state.favorites.isFavoriteMap[selectedRecipe?.id || ""],
  );
  const [activeImage, setActiveImage] = useState<string>("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5050";

  useEffect(() => {
    dispatch(fetchRecipeDetailsThunk(id)).then((res) => {
      if (res.meta.requestStatus === "fulfilled" && res.payload) {
        const recipe = res.payload as Recipe;
        if (recipe.images && recipe.images.length > 0) {
          setActiveImage(recipe.images[0]);
        }
        dispatch(
          fetchRelatedRecipesThunk({
            slug: recipe.slug || recipe.id,
            limit: 3,
          }),
        );
        if (isAuthenticated) {
          dispatch(checkIsFavoriteThunk(recipe.id));
        }
      }
    });
  }, [dispatch, id, isAuthenticated]);

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={() => dispatch(fetchRecipeDetailsThunk(id))}
      />
    );
  }

  if (loading || !selectedRecipe) {
    return (
      <Box className={styles.skeletonContainer}>
        <RecipeCardSkeleton />
      </Box>
    );
  }

  const coverUrl = activeImage
    ? activeImage.startsWith("http")
      ? activeImage
      : `${API_URL}${activeImage}`
    : "/placeholder-recipe.jpg";

  const handleFavoriteClick = () => {
    if (!isAuthenticated) {
      router.push("/signin");
      return;
    }
    dispatch(
      toggleFavoriteThunk({
        recipeId: selectedRecipe.id,
        currentlyFavorite: isFavorite,
      }),
    );
  };

  const sortedSteps = [...(selectedRecipe.steps || [])].sort(
    (a, b) => a.stepNumber - b.stepNumber,
  );

  return (
    <Box className={styles.container}>
      {/* title header */}
      <Box className={styles.topBar}>
        <Box>
          <Box className={styles.categoriesGroup}>
            {selectedRecipe.categories?.map((cat) => (
              <Chip
                key={cat.id}
                label={cat.name}
                color="primary"
                variant="outlined"
              />
            ))}
          </Box>
          <Typography variant="h3" gutterBottom color="primary">
            {selectedRecipe.title}
          </Typography>
          <Box className={styles.authorGroup}>
            <Avatar src={selectedRecipe.user?.avatar}>
              {selectedRecipe.user?.name?.charAt(0)}
            </Avatar>
            <Typography variant="subtitle1">
              By {selectedRecipe.user?.name || "Chef"}
            </Typography>
          </Box>
        </Box>
        <Button
          variant={isFavorite ? "contained" : "outlined"}
          color="error"
          startIcon={isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          onClick={handleFavoriteClick}
        >
          {isFavorite ? "Favorited" : "Add to Favorites"}
        </Button>
      </Box>

      <Box
        component="img"
        src={coverUrl}
        alt={selectedRecipe.title}
        className={styles.heroImage}
      />

      {/* gallery */}
      {selectedRecipe.images?.length > 1 && (
        <Box className={styles.galleryGrid}>
          {selectedRecipe.images.map((img, idx) => {
            const url = img.startsWith("http") ? img : `${API_URL}${img}`;
            return (
              <Box
                component="img"
                key={idx}
                src={url}
                alt={`Thumb ${idx}`}
                className={styles.galleryThumb}
                style={{
                  borderColor:
                    activeImage === img
                      ? "var(--mui-palette-primary-main)"
                      : undefined,
                }}
                onClick={() => setActiveImage(img)}
              />
            );
          })}
        </Box>
      )}

      <Box className={`${styles.paperCard} ${styles.statsBanner}`}>
        <Box className={styles.metaBadge}>
          <AccessTimeIcon color="primary" />
          <Box>
            <Typography variant="caption" color="textSecondary">
              Prep Time
            </Typography>
            <Typography variant="body1">
              {selectedRecipe.prepTime} mins
            </Typography>
          </Box>
        </Box>
        <Box className={styles.metaBadge}>
          <AccessTimeIcon color="secondary" />
          <Box>
            <Typography variant="caption" color="textSecondary">
              Cook Time
            </Typography>
            <Typography variant="body1">
              {selectedRecipe.cookTime} mins
            </Typography>
          </Box>
        </Box>
        <Box className={styles.metaBadge}>
          <RestaurantIcon color="primary" />
          <Box>
            <Typography variant="caption" color="textSecondary">
              Servings
            </Typography>
            <Typography variant="body1">
              {selectedRecipe.servings} people
            </Typography>
          </Box>
        </Box>
        <Box className={styles.metaBadge}>
          <VisibilityIcon color="action" />
          <Box>
            <Typography variant="caption" color="textSecondary">
              Total Views
            </Typography>
            <Typography variant="body1">{selectedRecipe.views || 0}</Typography>
          </Box>
        </Box>
      </Box>

      <Box className={styles.paperCard}>
        <Typography variant="h5" gutterBottom>
          Description
        </Typography>
        <Typography
          variant="body1"
          color="textSecondary"
          dangerouslySetInnerHTML={{ __html: selectedRecipe.description }}
        />
      </Box>

      <Box className={styles.contentGrid}>
        <Box className={styles.paperCard}>
          <Typography variant="h5" gutterBottom>
            Ingredients
          </Typography>
          <Divider style={{ marginBottom: 16 }} />
          {selectedRecipe.ingredients?.map((ri, idx) => (
            <Box key={idx} className={styles.ingredientItem}>
              <Checkbox size="small" color="primary" />
              <Typography variant="body1">
                <strong>
                  {ri.quantity} {ri.unit}
                </strong>{" "}
                {ri.ingredient?.name}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box className={styles.paperCard}>
          <Typography variant="h5" gutterBottom>
            Step-by-Step Instructions
          </Typography>
          <Divider style={{ marginBottom: 24 }} />
          {sortedSteps.map((step) => (
            <Box key={step.stepNumber} className={styles.stepItem}>
              <Box className={styles.stepNumber}>{step.stepNumber}</Box>
              <Box>
                <Typography variant="body1">{step.instruction}</Typography>
                {step.image && (
                  <Box
                    component="img"
                    src={
                      step.image.startsWith("http")
                        ? step.image
                        : `${API_URL}${step.image}`
                    }
                    alt={`Step ${step.stepNumber}`}
                    className={styles.stepImage}
                  />
                )}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {relatedRecipes.length > 0 && (
        <Box className={styles.relatedSection}>
          <Typography variant="h4" gutterBottom>
            You Might Also Like
          </Typography>
          <Box className={styles.relatedGrid}>
            {relatedRecipes.map((rel) => (
              <RecipeCard key={rel.id} recipe={rel} />
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}
