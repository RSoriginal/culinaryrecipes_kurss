import React, { useCallback, useEffect, useState } from 'react';
import {
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonLabel,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonSpinner,
  IonTitle,
  IonToolbar
} from '@ionic/react';
import { restaurantOutline, searchOutline } from 'ionicons/icons';
import RecipeCard from '../components/RecipeCard';
import {
  getCategories,
  getMealsByCategory,
  searchMealsByIngredient,
  searchMealsByName
} from '../services/mealApi';

export default function RecipesPage() {
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState('name');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const list = await getCategories();
        setCategories(list.map((item) => item.strCategory));
      } catch (err) {
        setCategories(['Beef', 'Chicken', 'Pasta', 'Seafood', 'Dessert', 'Vegetarian', 'Breakfast']);
      }
    };
    fetchCategories();
  }, []);

  const loadRecipes = useCallback(async (query, mode, category) => {
    setLoading(true);
    setError('');
    try {
      const trimmed = query.trim();
      let results = [];
      if (trimmed) {
        if (mode === 'ingredient') {
          results = await searchMealsByIngredient(trimmed);
        } else {
          results = await searchMealsByName(trimmed);
        }
      } else if (category && category !== 'All') {
        results = await getMealsByCategory(category);
      } else {
        results = await searchMealsByName('');
      }
      setMeals(results);
    } catch (err) {
      setError('Не вдалося завантажити рецепти. Перевірте підключення до інтернету.');
      setMeals([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadRecipes(searchQuery, searchMode, selectedCategory);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchQuery, searchMode, selectedCategory, loadRecipes]);

  const handleRefresh = async (event) => {
    await loadRecipes(searchQuery, searchMode, selectedCategory);
    event.detail.complete();
  };

  const handleCategorySelect = (category) => {
    setSearchQuery('');
    setSelectedCategory(category);
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonTitle>Culi-Foods - Кулінарні рецепти</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent />
        </IonRefresher>

        <div className="search-controls">
          <IonSearchbar
            className="custom-searchbar"
            value={searchQuery}
            debounce={0}
            onIonInput={(e) => setSearchQuery(e.detail.value || '')}
            onIonClear={() => setSearchQuery('')}
            placeholder={
              searchMode === 'name'
                ? 'Пошук за назвою (напр. Pasta)...'
                : 'Пошук за інгредієнтом (напр. Chicken)...'
            }
          />
          <IonSegment
            className="search-mode-segment"
            value={searchMode}
            onIonChange={(e) => setSearchMode(e.detail.value)}
          >
            <IonSegmentButton value="name">
              <IonLabel>За назвою</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="ingredient">
              <IonLabel>За інгредієнтом</IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </div>

        {!searchQuery.trim() && (
          <div className="categories-row">
            <IonChip
              className={selectedCategory === 'All' ? 'category-chip selected' : 'category-chip'}
              onClick={() => handleCategorySelect('All')}
            >
              Усі
            </IonChip>
            {categories.map((category) => (
              <IonChip
                key={category}
                className={selectedCategory === category ? 'category-chip selected' : 'category-chip'}
                onClick={() => handleCategorySelect(category)}
              >
                {category}
              </IonChip>
            ))}
          </div>
        )}

        {loading && (
          <div className="state-container">
            <IonSpinner name="crescent" color="primary" />
          </div>
        )}

        {!loading && error && (
          <div className="state-container">
            <IonIcon icon={restaurantOutline} className="state-icon" />
            <h3 className="state-title">Помилка</h3>
            <p className="state-text">{error}</p>
          </div>
        )}

        {!loading && !error && meals.length === 0 && (
          <div className="state-container">
            <IonIcon icon={searchOutline} className="state-icon" />
            <h3 className="state-title">Нічого не знайдено</h3>
            <p className="state-text">
              Спробуйте ввести іншу назву страви або інгредієнт англійською мовою.
            </p>
          </div>
        )}

        {!loading && !error && meals.length > 0 && (
          <div className="recipes-grid">
            {meals.map((meal) => (
              <RecipeCard key={meal.idMeal} meal={meal} />
            ))}
          </div>
        )}
      </IonContent>
    </IonPage>
  );
}
