const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export async function searchMealsByName(query = '') {
  const response = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(query.trim())}`);
  if (!response.ok) {
    throw new Error('Помилка завантаження рецептів');
  }
  const data = await response.json();
  return data.meals || [];
}

export async function searchMealsByIngredient(ingredient) {
  const cleaned = ingredient.trim();
  if (!cleaned) {
    return searchMealsByName('');
  }
  const response = await fetch(`${BASE_URL}/filter.php?i=${encodeURIComponent(cleaned)}`);
  if (!response.ok) {
    throw new Error('Помилка пошуку за інгредієнтом');
  }
  const data = await response.json();
  return data.meals || [];
}

export async function getMealsByCategory(category) {
  const response = await fetch(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
  if (!response.ok) {
    throw new Error('Помилка завантаження категорії');
  }
  const data = await response.json();
  return data.meals || [];
}

export async function getMealById(id) {
  const response = await fetch(`${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`);
  if (!response.ok) {
    throw new Error('Помилка завантаження рецепта');
  }
  const data = await response.json();
  return data.meals ? data.meals[0] : null;
}

export async function getCategories() {
  const response = await fetch(`${BASE_URL}/categories.php`);
  if (!response.ok) {
    throw new Error('Помилка завантаження категорій');
  }
  const data = await response.json();
  return data.categories || [];
}

export function extractIngredients(meal) {
  if (!meal) {
    return [];
  }
  const ingredients = [];
  for (let i = 1; i <= 20; i += 1) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name && name.trim()) {
      ingredients.push({
        name: name.trim(),
        measure: measure ? measure.trim() : ''
      });
    }
  }
  return ingredients;
}
