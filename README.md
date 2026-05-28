# Volume Manager

Форма создания Volume для тестового задания (Vue 3 + TypeScript + Composition API).

## Запуск

```bash
npm install
npm run dev
```

## Тесты

```bash
npm test
```

## Сборка

```bash
npm run build
```

## Функции

- Поле **name**: обязательное, латиница/цифры/дефис, проверка уникальности через `mockApi.checkName`
- Поле **type**: `block` | `file`
- Поле **size**: число + единица, при сохранении — `sizeBytes`
- Переключатель в шапке: десятичная (×1000) / двоичная (×1024) система для единиц размера
- После «Сохранить» — JSON payload рядом с формой

Занятые имена в mock: `fast-storage`, `cold-disk`, `dark-pool` и др. (см. `src/entities/volume/api/volumeApi.ts`).
