import React from 'react';
import {
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonTitle,
  IonToolbar
} from '@ionic/react';
import { heartOutline } from 'ionicons/icons';
import RecipeCard from '../components/RecipeCard';
import { useFavorites } from '../context/FavoritesContext';

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonTitle>Обрані рецепти</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {favorites.length === 0 ? (
          <div className="state-container">
            <IonIcon icon={heartOutline} className="state-icon" />
            <h3 className="state-title">Список порожній</h3>
            <p className="state-text">
              Натисніть на іконку серця на будь-якому рецепті, щоб зберегти його тут.
            </p>
          </div>
        ) : (
          <div className="recipes-grid">
            {favorites.map((meal) => (
              <RecipeCard key={meal.idMeal} meal={meal} />
            ))}
          </div>
        )}
      </IonContent>
    </IonPage>
  );
}
