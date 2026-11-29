# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Порівняння підходів до стилізації
Для цього проєкту зручніше використовувати звичайні CSS-класи, оскільки вони повністю відокремлюють стилі від логіки компонента та забезпечують простий і зрозумілий синтаксис. Styled Components є потужним інструментом для динамічної стилізації на основі props, але для невеликого застосунку вони створюють зайву залежність і ускладнюють код."

## Запуск десктопної версії

1. Завантажте збірку **NW.js SDK** для вашої операційної системи з офіційного сайту `nwjs.io/downloads`.
2. Розпакуйте архів поза репозиторієм (наприклад, у `~/nwjs/nwjs.app` на macOS або `C:\nwjs` на Windows).
3. У теці `frontend/` виконайте production-збірку командою `npm run build` (у `frontend/vite.config.js` має бути вказано `base: "./"`, а маніфест `package.json` розміщено в `frontend/public/`).
4. Перейдіть у теку `dist` і запустіть контейнер із крапкою: `cd dist && ~/nwjs/nwjs.app/Contents/MacOS/nwjs .` (для швидкого запуску додано скрипт `npm run desktop` у `frontend/package.json`).  4