# Лабораторная работа № 11 — JavaScript ES6 и React.js

Дисциплина: Разработка Web-приложений.
Выполнены задания 1–10 со страниц 27–31 методического пособия.

## Быстрый запуск

Откройте `dist/index.html` двойным щелчком. Все 10 страниц работают без сервера и без интернета: React и фотографии уже включены в сборку. Для просмотра исходников используйте `src/`.

## Пересборка (если изменён код)

Нужен Node.js 18 или новее с npm:

```sh
npm install
npm run build
npm start
```

Откройте http://127.0.0.1:3011. Для остановки сервера нажмите Ctrl+C.
При использовании pnpm: `pnpm install`, `pnpm run build`, `pnpm start`.

## Соответствие заданиям

| № | Исходный файл | Что выполнено |
|---|---|---|
| 1 | src/tasks/task-01/index.js | Список любимой еды, JSX, ReactDOM.render, root |
| 2 | src/tasks/task-02/index.js | Фамилия, имя и счастливое число из const через {} |
| 3 | src/tasks/task-03/index.js | Стили заголовка через style |
| 4 | src/components/App.jsx, Heading.jsx, List.jsx | App собирает Heading, List, List; рендер в src/tasks/task-04/index.js |
| 5 | src/math.js, src/tasks/task-05/index.js | pi — default export, doublePi/triplePi — именованные функции |
| 6 | src/components/Greeting.jsx, src/greeting.js | Good Morning / Good Afternoon / Good Night по локальному часу |
| 7 | src/components/ContactCard.jsx, src/tasks/task-07/index.js | 3 карточки с именем, фото, телефоном, почтой через props в ReactDOM.render |
| 8 | src/components/Counter.jsx | useState, кнопки + и -, в том числе отрицательные значения |
| 9 | src/components/Clock.jsx | Часы Кемерова, обновление каждую секунду, кнопка Get Time |
| 10 | src/components/HelloForm.jsx | Управляемая форма, Hello + текст после Submit; Enter также работает |

## Принятые решения

- Использован именно React 17.0.2 и ReactDOM.render, как в методичке.
- В задании 6 границы не заданы: 00:00–11:59 — Good Morning, 12:00–17:59 — Good Afternoon, 18:00–23:59 — Good Night. Используется время компьютера.
- В задании 9 часовой пояс Asia/Novokuznetsk (Кемерово, UTC+7), как у приведённого в пособии сайта. Отображается время системных часов компьютера; синхронизации с сервером точного времени нет.
- Телефоны и адреса почты в карточках демонстрационные; фотографии не соответствуют указанным именам.
- Ссылки на стартовые проекты CodeSandbox не открылись при подготовке работы. Реализация опирается на текст и иллюстрации PDF. Размещение на CodeSandbox в задании разрешено, но не обязательно.

## Фотографии из интернета (задание 7)

Копии сохранены в public/images и dist/images для работы без сети:

- https://randomuser.me/api/portraits/women/44.jpg
- https://randomuser.me/api/portraits/women/68.jpg
- https://randomuser.me/api/portraits/men/32.jpg

## Проверка

В папке `../evidence/` находятся скриншоты и протокол браузерной проверки. Проверены все 10 страниц, границы приветствия, счётчик, смена суток в часах, форма, экранирование HTML и ширина экрана 390 px.
