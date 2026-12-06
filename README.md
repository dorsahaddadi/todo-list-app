# To-Do List Web App

A task manager built with **HTML, SCSS/CSS and vanilla JavaScript** (no frameworks).

## Features
- **Sign-in screen** with form validation (required username, email checked with a regular expression, Enter-key support)
- **Add tasks** with a title and description through a pop-up editor
- **Priority levels (1–4)**, each with its own color-coded check mark
- **Categories** (Chores, Work, Personal, Errands, Other), each shown in its own colored box on the "My Projects" page
- **Completed tasks** page plus a live counter of finished tasks in the sidebar
- **Collapsible sidebar** with animated open/close and tooltips

## Technologies
- HTML5
- SCSS (split into partials: variables, base styles, layout) compiled to minified CSS
- JavaScript (DOM manipulation, event handling, dynamically created elements)

## How to run
Open `toDoList.html` in any modern web browser. No installation needed.

## Project structure
```
toDoList.html          Main page
toDoList.js            App logic
styleJS.css            Classes toggled by JavaScript (show/hide, priorities)
indexStyle.scss        SCSS entry file
_indexBasic.scss       Base/reset styles and font
_indexVarMix.scss      Color variables
_indexLayout.scss      Layout and component styles
indexStyle.min.css     Compiled, minified CSS
```
