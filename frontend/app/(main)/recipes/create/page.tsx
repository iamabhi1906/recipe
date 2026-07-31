"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Alert from "@mui/material/Alert";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";
import { useAppDispatch, useAppSelector } from "@/src/store/hooks";
import { fetchCategoriesThunk } from "@/src/features/categories/category.action";
import { createRecipeThunk } from "@/src/features/recipes/recipe.action";
import { UploadFolder } from "@/src/features/uploads/upload.types";
import styles from "./create-recipe.module.css";
import { FormTextField } from "@/src/components/forms/form-text-field";
import { FormRichTextEditor } from "@/src/components/forms/form-rich-text-editor";
import { FormImageUpload } from "@/src/components/forms/form-image-upload";
import { IngredientAutocomplete } from "@/src/components/forms/ingredient-autocomplete";
import { CategoryAutocomplete } from "@/src/components/forms/category-autocomplete";
import { CreateRecipeDto } from "@/src/features/recipes/recipe.types";

const createRecipeSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  images: z.array(z.string()).min(1, "Upload at least one image"),
  prepTime: z.number().min(1, "Prep time required (mins)"),
  cookTime: z.number().min(1, "Cook time required (mins)"),
  servings: z.number().min(1, "Servings required"),
  categoryIds: z.array(z.string()).min(1, "Select at least one category"),
  ingredients: z
    .array(
      z.object({
        name: z.string().min(1, "Ingredient name required"),
        quantity: z.string().min(1, "Quantity required"),
        unit: z.string().min(1, "Unit required"),
      }),
    )
    .min(1, "Add at least one ingredient"),
  steps: z
    .array(
      z.object({
        stepNumber: z.number(),
        instruction: z.string().min(5, "Instruction required"),
        image: z.string().optional(),
      }),
    )
    .min(1, "Add at least one step"),
});

type FormValues = z.infer<typeof createRecipeSchema>;

export default function CreateRecipePage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const { categories } = useAppSelector((state) => state.categories);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<FormValues>({
    resolver: zodResolver(createRecipeSchema),
    defaultValues: {
      title: "",
      description: "",
      images: [],
      prepTime: 15,
      cookTime: 30,
      servings: 4,
      categoryIds: [],
      ingredients: [{ name: "", quantity: "1", unit: "cup" }],
      steps: [{ stepNumber: 1, instruction: "" }],
    },
  });

  const {
    fields: ingredientFields,
    append: appendIngredient,
    remove: removeIngredient,
  } = useFieldArray({
    control,
    name: "ingredients",
  });

  const {
    fields: stepFields,
    append: appendStep,
    remove: removeStep,
  } = useFieldArray({
    control,
    name: "steps",
  });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/signin");
    }
    dispatch(fetchCategoriesThunk());
  }, [dispatch, isAuthenticated, router]);

  const onSubmit = async (data: FormValues) => {
    setSubmitError(null);
    try {
      const formattedCategoryIds = data.categoryIds
        .map((id) => Number(id))
        .filter((n) => !isNaN(n));
      const formattedSteps = data.steps.map((s, idx) => ({
        stepNumber: idx + 1,
        instruction: s.instruction,
        image: s.image && s.image.startsWith("http") ? s.image : undefined,
      }));

      const payload = {
        title: data.title,
        description: data.description,
        images: data.images,
        prepTime: Math.max(1, Number(data.prepTime)),
        cookTime: Math.max(1, Number(data.cookTime)),
        servings: Math.max(1, Number(data.servings)),
        categoryIds: formattedCategoryIds,
        ingredients: data.ingredients,
        steps: formattedSteps,
      };

      const result = await dispatch(
        createRecipeThunk(payload as CreateRecipeDto),
      );
      if (createRecipeThunk.fulfilled.match(result)) {
        router.push(`/recipes/${result.payload.slug || result.payload.id}`);
      } else {
        setSubmitError(
          (result.payload as string) ||
            "Failed to create recipe. Please check your inputs.",
        );
      }
    } catch (err) {
      console.log(err);
      setSubmitError("An error occurred while creating recipe");
    }
  };

  const hasFormErrors = Object.keys(errors).length > 0;

  return (
    <Box className={styles.container}>
      <Typography variant="h3" color="primary" gutterBottom>
        Create New Recipe
      </Typography>
      <Typography
        variant="body1"
        color="textSecondary"
        style={{ marginBottom: 32 }}
      >
        Share your signature dish with food lovers around the world.
      </Typography>

      {submitError && (
        <Alert
          severity="error"
          sx={{ mb: 3 }}
          onClose={() => setSubmitError(null)}
        >
          {submitError}
        </Alert>
      )}

      {hasFormErrors && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          Please complete all required fields (Title, Description, Images,
          Categories, Ingredients, and Steps) before publishing.
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <Box className={styles.paperCard}>
          <Typography variant="h5" style={{ marginBottom: 24 }}>
            Basic Information
          </Typography>
          <FormTextField
            name="title"
            control={control}
            label="Recipe Title"
            style={{ marginBottom: 24 }}
          />
          <FormRichTextEditor
            name="description"
            control={control}
            label="Recipe Description"
          />
          <Box className={styles.metaGrid}>
            <FormTextField
              name="prepTime"
              control={control}
              label="Prep Time (mins)"
              type="number"
            />
            <FormTextField
              name="cookTime"
              control={control}
              label="Cook Time (mins)"
              type="number"
            />
            <FormTextField
              name="servings"
              control={control}
              label="Servings"
              type="number"
            />
          </Box>
          <Box className={styles.categoriesBox}>
            <CategoryAutocomplete
              name="categoryIds"
              control={control}
              label="Select Categories"
              initialCategories={categories}
            />
          </Box>
        </Box>

        <Box className={styles.paperCard}>
          <Typography variant="h5" style={{ marginBottom: 8 }}>
            Images & Cover
          </Typography>
          <FormImageUpload
            name="images"
            control={control}
            label="Upload Recipe Images"
            multiple
            folder={UploadFolder.RECIPES}
          />
        </Box>

        <Box className={styles.paperCard}>
          <Box className={styles.sectionHeader}>
            <Typography variant="h5">Ingredients</Typography>
            <Button
              startIcon={<AddIcon />}
              onClick={() =>
                appendIngredient({ name: "", quantity: "1", unit: "tbsp" })
              }
            >
              Add Ingredient
            </Button>
          </Box>
          {ingredientFields.map((field, idx) => (
            <Box key={field.id} className={styles.dynamicRow}>
              <IngredientAutocomplete
                name={`ingredients.${idx}.name`}
                control={control}
                label="Ingredient Name"
              />
              <FormTextField
                name={`ingredients.${idx}.quantity`}
                control={control}
                label="Quantity"
              />
              <FormTextField
                name={`ingredients.${idx}.unit`}
                control={control}
                label="Unit"
              />
              <IconButton
                color="error"
                onClick={() => removeIngredient(idx)}
                disabled={ingredientFields.length === 1}
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          ))}
        </Box>

        <Box className={styles.paperCard}>
          <Box className={styles.sectionHeader}>
            <Typography variant="h5">Step-by-Step Instructions</Typography>
            <Button
              startIcon={<AddIcon />}
              onClick={() =>
                appendStep({
                  stepNumber: stepFields.length + 1,
                  instruction: "",
                })
              }
            >
              Add Step
            </Button>
          </Box>
          {stepFields.map((field, idx) => (
            <Box key={field.id} className={styles.stepRow}>
              <Box className={styles.stepContent}>
                <Typography variant="subtitle2" style={{ marginBottom: 8 }}>
                  Step {idx + 1}
                </Typography>
                <FormTextField
                  name={`steps.${idx}.instruction`}
                  control={control}
                  label="Instruction"
                  multiline
                  rows={2}
                />
              </Box>
              <IconButton
                color="error"
                onClick={() => removeStep(idx)}
                disabled={stepFields.length === 1}
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          ))}
        </Box>

        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="large"
          startIcon={<SaveIcon />}
          disabled={isSubmitting}
          fullWidth
          className={styles.submitBtn}
        >
          {isSubmitting ? "Publishing..." : "Publish Recipe"}
        </Button>
      </Box>
    </Box>
  );
}
