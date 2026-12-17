# Culi-Foods (React 19 + Ionic 9 + Capacitor 9)

Мобільний кросплатформний застосунок для Android із базою кулінарних
рецептів на основі відкритого API TheMealDB.

## Функціональність
Перегляд каталогу рецептів із фільтрацією за категоріями, пошук за назвою
страви або інгредієнтом, детальний перегляд рецепта з інгредієнтами,
мірами, інструкцією та відеорецептом YouTube, а також збереження обраних
рецептів у локальному сховищі пристрою.

## Технології
React 19.3.1, React Router 7.18.8, Ionic Framework 9.1.1, Vite 8.4.4,
Capacitor 9.2.0 (@capacitor/android), плагіни @capacitor/preferences 9.0.2,
@capacitor/haptics 9.0.0, @capacitor/toast 9.0.2, TheMealDB API,
Node.js 24 LTS, NPM 11.

## Встановлення та запуск у браузері
```bash
npm install

npm run dev
 ```
## Збірка для Android
```bash
npm run build
npx cap sync android
npx cap open android
```

## Структура проєкту
index.html, package.json, package-lock.json, capacitor.config.json,
vite.config.js, src/ (pages, components, context, services, theme), android/.
