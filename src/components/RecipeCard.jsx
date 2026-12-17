import React from 'react';
import { IonButton, IonCard, IonIcon } from '@ionic/react';
import { heart, heartOutline } from 'ionicons/icons';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export default function RecipeCard({ meal }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(meal.idMeal);

  const handleOpen = () => {
    navigate(`/recipe/${meal.idMeal}`);
  };

  const handleFavoriteClick = (event) => {
    event.stopPropagation();
    toggleFavorite(meal);
  };

  return (
    <IonCard className="recipe-card" button onClick={handleOpen}>
      <div className="recipe-card-media">
        <img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" />
        <IonButton
          fill="clear"
          className="recipe-fav-btn"
          aria-label={favorite ? 'Видалити з обраного' : 'Додати до обраного'}
          onClick={handleFavoriteClick}
        >
          <IonIcon
            slot="icon-only"
            icon={favorite ? heart : heartOutline}
            className={favorite ? 'fav-icon active' : 'fav-icon'}
          />
        </IonButton>
      </div>
      <div className="recipe-card-body">
        <h2 className="recipe-card-title">{meal.strMeal}</h2>
        {(meal.strCategory || meal.strArea) && (
          <p className="recipe-card-meta">
            {[meal.strCategory, meal.strArea].filter(Boolean).join(' • ')}
          </p>
        )}
      </div>
    </IonCard>
  );
}
