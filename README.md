# YouTalk Blog

Репозиторий проекта адаптивного веб-сайта блога «YouTalk» о психологии и ментальном здоровье.

## Страницы
- **index.html** — главная страница блога с фильтром и карточками статей
- **article.html** — страница отдельной статьи с контентом и боковой панелью

## Технологии и методологии
- HTML5 (семантические теги `<header>`, `<main>`, `<footer>`, `<section>`, `<article>`)
- CSS3 (Flexbox, Grid, медиа-запросы)
- Методология БЭМ для наименования классов
- Accessibility: `aria-*` атрибуты, `alt` для изображений, `focus-visible`, `cursor:pointer`
- Mobile-first подход с breakpoints для мобильных, планшетов и десктопов

## Структура проекта
```
youtalk-blog/
├── index.html
├── article.html
├── css/
│   ├── style.css
│   └── blocks/
│       ├── header.css
│       ├── main.css
│       └── footer.css
├── images/
│   ├── icons/    # SVG иконки
│   └── photos/   # PNG изображения
└── README.md
```

## Запуск проекта
1. Клонировать репозиторий:
   ```bash
   git clone https://github.com/MarulMarlou/youtalk-blog.git
   cd youtalk-blog
```  
2. Открыть `index.html` в браузере или запустить Live Server в VS Code.

