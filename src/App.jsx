import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { bookOutline, heartOutline } from 'ionicons/icons';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

import './theme/variables.css';
import './theme/app.css';

import { FavoritesProvider } from './context/FavoritesContext';
import RecipesPage from './pages/RecipesPage';
import FavoritesPage from './pages/FavoritesPage';
import RecipeDetailPage from './pages/RecipeDetailPage';

setupIonicReact({
  mode: 'md'
});

export default function App() {
  return (
    <IonApp>
      <FavoritesProvider>
        <IonReactRouter>
          <IonTabs>
            <IonRouterOutlet>
              <Routes>
                <Route path="/recipes" element={<RecipesPage />} />
                <Route path="/favorites" element={<FavoritesPage />} />
                <Route path="/recipe/:id" element={<RecipeDetailPage />} />
                <Route path="/" element={<Navigate to="/recipes" replace />} />
              </Routes>
            </IonRouterOutlet>
            <IonTabBar slot="bottom">
              <IonTabButton tab="recipes" href="/recipes">
                <IonIcon icon={bookOutline} />
                <IonLabel>Рецепти</IonLabel>
              </IonTabButton>
              <IonTabButton tab="favorites" href="/favorites">
                <IonIcon icon={heartOutline} />
                <IonLabel>Обране</IonLabel>
              </IonTabButton>
            </IonTabBar>
          </IonTabs>
        </IonReactRouter>
      </FavoritesProvider>
    </IonApp>
  );
}
