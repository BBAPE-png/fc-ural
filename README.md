# ФК «Урал» — концепт сайта

Интерактивная вёрстка концепта сайта ФК «Урал» Екатеринбург по макетам из Figma:
- главная страница (9 секций, адаптив 1440px / 390px);
- 4 интерактивные шторки (профиль игрока для 13 игроков, гид «Как добраться», отчёт матча, быстрый просмотр футболки) и поиск;
- 3-шаговый демо-сценарий покупки билета (`#/tickets`).

## Локальный запуск

```bash
npm install
npm run dev
```

Сборка статики в `dist/`:

```bash
npm run build
npm run preview
```

## Деплой на GitHub Pages

Проект уже настроен под GitHub Pages (`base: './'`, `HashRouter`, `public/.nojekyll` и `.github/workflows/deploy.yml`).

1. Создай пустой репозиторий на GitHub (например, `fc-ural`).
2. Инициализируй git и запушь код в ветку `main`:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial FC Ural site"
   git remote add origin https://github.com/<USERNAME>/<REPO>.git
   git push -u origin main
   ```
3. На GitHub открой **Settings → Pages → Build and deployment → Source** и выбери **GitHub Actions**.
4. Через ~1 минуту сайт будет доступен по адресу `https://<USERNAME>.github.io/<REPO>/`.
