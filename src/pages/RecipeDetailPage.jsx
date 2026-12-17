import React, { useEffect, useState } from 'react';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonSpinner,
  IonTitle,
  IonToolbar
} from '@ionic/react';
import { heart, heartOutline, logoYoutube, restaurantOutline } from 'ionicons/icons';
import { useParams } from 'react-router-dom';
import { extractIngredients, getMealById } from '../services/mealApi';
import { useFavorites } from '../context/FavoritesContext';

export default function RecipeDetailPage() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const fetchMeal = async () => {
      setLoading(true);
      setError('');
      try {
        const result = await getMealById(id);
        if (!result) {
          setError('Рецепт не знайдено.');
        } else {
          setMeal(result);
        }
      } catch (err) {
        setError('Не вдалося завантажити деталі рецепта.');
      } finally {
        setLoading(false);
      }
    };
    fetchMeal();
  }, [id]);

  const favorite = meal ? isFavorite(meal.idMeal) : false;
  const ingredients = extractIngredients(meal);
  const steps = meal && meal.strInstructions
    ? meal.strInstructions
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
    : [];

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/recipes" text="Назад" />
          </IonButtons>
          <IonTitle>{meal ? meal.strMeal : 'Рецепт'}</IonTitle>
          {meal && (
            <IonButtons slot="end">
              <IonButton
                onClick={() => toggleFavorite(meal)}
                aria-label={favorite ? 'Видалити з обраного' : 'Додати до обраного'}
              >
                <IonIcon
                  slot="icon-only"
                  icon={favorite ? heart : heartOutline}
                  className={favorite ? 'fav-icon active' : 'fav-icon'}
                />
              </IonButton>
            </IonButtons>
          )}
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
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

        {!loading && !error && meal && (
          <>
            <img className="detail-hero" src={meal.strMealThumb} alt={meal.strMeal} />
            <div className="detail-container">
              <h1 className="detail-title">{meal.strMeal}</h1>

              <div className="detail-tags">
                {meal.strCategory && <IonChip className="detail-tag">{meal.strCategory}</IonChip>}
                {meal.strArea && <IonChip className="detail-tag">{meal.strArea}</IonChip>}
              </div>

              <div className="detail-section">
                <h2 className="detail-section-title">Інгредієнти ({ingredients.length})</h2>
                <ul className="ingredients-list">
                  {ingredients.map((item, index) => (
                    <li key={`${item.name}-${index}`} className="ingredient-row">
                      <span className="ingredient-name">{item.name}</span>
                      <span className="ingredient-measure">{item.measure}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="detail-section">
                <h2 className="detail-section-title">Інструкція приготування</h2>
                <ol className="instructions-list">
                  {steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="detail-actions">
                <IonButton
                  expand="block"
                  fill={favorite ? 'outline' : 'solid'}
                  onClick={() => toggleFavorite(meal)}
                >
                  <IonIcon slot="start" icon={favorite ? heart : heartOutline} />
                  {favorite ? 'Видалити з обраного' : 'Додати до обраного'}
                </IonButton>

                {meal.strYoutube && (
                  <IonButton
                    expand="block"
                    fill="outline"
                    color="medium"
                    href={meal.strYoutube}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <IonIcon slot="start" icon={logoYoutube} />
                    Відеорецепт на YouTube
                  </IonButton>
                )}
              </div>
            </div>
          </>
        )}
      </IonContent>
    </IonPage>
  );
}
