# 🌐 Web Programming — Course Materials

<p align="center">
  <img alt="University: ELTE" src="https://img.shields.io/badge/University-ELTE-1F4E79?style=for-the-badge">
  <img alt="Program: BSc Computer Science" src="https://img.shields.io/badge/Program-BSc%20Computer%20Science-1F4E79?style=for-the-badge">
  <img alt="Semester: 3" src="https://img.shields.io/badge/Semester-3-6A1B9A?style=for-the-badge">
  <img alt="Summaries: 25" src="https://img.shields.io/badge/Summaries-25-B26A00?style=for-the-badge">
  <img alt="Status: Completed" src="https://img.shields.io/badge/Status-Completed-2E7D32?style=for-the-badge">
</p>

<p align="center">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&amp;logo=javascript&amp;logoColor=white">
  <img alt="PHP" src="https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&amp;logo=php&amp;logoColor=white">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white">
  <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white">
  <img alt="JSON" src="https://img.shields.io/badge/JSON-000000?style=for-the-badge&amp;logo=json&amp;logoColor=white">
</p>

> **Lecture summaries, practice summaries, homework and exam practice for the course Web Programming, sorted class by class.** Made for students who take this course now, prepare for the exam, or want to learn the topic on their own.

---

## 📖 Table of Contents

- [📚 About the Course](#-about-the-course)
- [🧠 Topics Covered](#-topics-covered)
- [📅 Class by Class](#-class-by-class)
- [📂 Repository Structure](#-repository-structure)
- [🚀 Getting Started](#-getting-started)
- [🔗 External Resources](#-external-resources)
- [📜 Disclaimer](#-disclaimer)
- [🌟 Star This Repo](#-star-this-repo)

---

## 📚 About the Course

| Detail | Info |
|---|---|
| **🏫 University** | Eötvös Loránd University (ELTE), Budapest |
| **🎓 Program** | BSc Computer Science |
| **📆 Semester** | 3 |
| **📘 Lectures** | 13 summaries (PDF and Markdown) |
| **📝 Practices** | 12 summaries (PDF and Markdown) |
| **🏠 Homework** | 72 files in [`homework/`](homework) |
| **🧾 Exams** | 98 files in [`exams/`](exams) |
| **🧰 Tools** | JavaScript, PHP, HTML5, CSS, JSON |

Semester 3 course on client-side and server-side web programming. The JavaScript part covers the DOM, events, forms, canvas games and AJAX with fetch; the PHP part covers request parameters and validation, JSON file storage, CRUD applications, authentication and sessions.

🎯 In this course we learned to make pages interactive with JavaScript and to build server-side applications with PHP.

---

## 🧠 Topics Covered

- **JavaScript** — functions, arrays, objects and classes
- **The DOM** — read, build and change a page
- **Events** — handlers, bubbling and delegation
- **Application design** — keep the data and the page apart
- **Browser tools** — timers, localStorage, forms and canvas games
- **Asynchronous code** — promises, async and await, fetch
- **PHP** — templates, form processing and validation
- **Data storage** — JSON files behind a small storage class
- **Sessions** — login, authentication and file upload
- **Architecture** — Post-Redirect-Get and MVC

---

## 📅 Class by Class

The number of a class is also the number at the start of the file names, so every file with `01-` belongs to class 1.

| Class | Lecture | Practice |
|:---:|---|---|
| **01** | [JavaScript Language Features](<lectures/01-javascript-language-features.pdf>) | [JavaScript Basics and the DOM](<practices/01-javascript-basics-and-dom.pdf>) |
| **02** | [The DOM: Programming the User Interface](<lectures/02-the-dom.pdf>) | [Loops, Tables and DOM Output](<practices/02-javascript-loops-tables-and-dom-output.pdf>) |
| **03** | [Event Handling](<lectures/03-event-handling.pdf>) | [Event Handling and Delegation](<practices/03-event-handling-and-arrays-of-objects.pdf>) |
| **04** | [Code Organization and Application Design](<lectures/04-code-organization.pdf>) | [Hangman: State, Rendering and Small DOM Games](<practices/04-hangman-dom-game.pdf>) |
| **05** | [Timers, Storage, Forms and Built-in Objects](<lectures/05-timers-data-persistence-forms.pdf>) | [Forms, Mouse Events and Saving to localStorage](<practices/05-forms-and-event-delegation.pdf>) |
| **06** | [Canvas, Animations and Browser APIs](<lectures/06-canvas-animations-and-apis.pdf>) | [Canvas Games: Game Loop, Physics and Collision](<practices/06-canvas-games.pdf>) |
| **07** | [Asynchronous Programming, AJAX, this and Exceptions](<lectures/07-asynchronous-programming-and-ajax.pdf>) | [PHP Basics: Templates, Arrays and Loops](<practices/07-php-basics.pdf>) |
| **08** | [HTTP, PHP and Generating Output](<lectures/08-php-http-and-output-generation.pdf>) | [PHP: GET Parameters and Input Validation](<practices/08-php-get-parameters-and-validation.pdf>) |
| **09** | [Input from the Client and Form Processing](<lectures/09-form-processing-in-php.pdf>) | [PHP: Storing Data in JSON Files](<practices/09-php-json-file-storage.pdf>) |
| **10** | [Data Storage in PHP](<lectures/10-data-storage-in-php.pdf>) | [PHP CRUD: Validating and Saving Contacts](<practices/10-php-crud-contacts.pdf>) |
| **11** | [Sessions, Authentication and File Upload](<lectures/11-sessions-and-authentication.pdf>) | [PHP: Sessions, Login and Protected Pages](<practices/11-php-authentication-and-sessions.pdf>) |
| **12** | [AJAX with a PHP Server](<lectures/12-ajax-with-php.pdf>) | [AJAX with fetch: Filtering Without Reloading](<practices/12-ajax-and-fetch.pdf>) |
| **13** | [Organizing PHP Code: PRG, MVC and Outlook](<lectures/13-design-patterns-and-outlook.pdf>) | – |

---

## 📂 Repository Structure

Click a name to open it. ✅ is in this repository, 🔒 is not included.

<details>
<summary><b>Open the file tree</b> (119 lines)</summary>

<pre>
<b>Web Programming/</b>
│
├── ✅ <a href="README.md">README.md</a>
│
├── <b>lectures/</b>  <i>13 summaries (PDF + md)</i>
│   ├── ✅ <a href="lectures/01-javascript-language-features.pdf">01-javascript-language-features</a>  (<a href="lectures/01-javascript-language-features.md">md</a>)
│   ├── ✅ <a href="lectures/02-the-dom.pdf">02-the-dom</a>  (<a href="lectures/02-the-dom.md">md</a>)
│   ├── ✅ <a href="lectures/03-event-handling.pdf">03-event-handling</a>  (<a href="lectures/03-event-handling.md">md</a>)
│   ├── ✅ <a href="lectures/04-code-organization.pdf">04-code-organization</a>  (<a href="lectures/04-code-organization.md">md</a>)
│   ├── ✅ <a href="lectures/05-timers-data-persistence-forms.pdf">05-timers-data-persistence-forms</a>  (<a href="lectures/05-timers-data-persistence-forms.md">md</a>)
│   ├── ✅ <a href="lectures/06-canvas-animations-and-apis.pdf">06-canvas-animations-and-apis</a>  (<a href="lectures/06-canvas-animations-and-apis.md">md</a>)
│   ├── ✅ <a href="lectures/07-asynchronous-programming-and-ajax.pdf">07-asynchronous-programming-and-ajax</a>  (<a href="lectures/07-asynchronous-programming-and-ajax.md">md</a>)
│   ├── ✅ <a href="lectures/08-php-http-and-output-generation.pdf">08-php-http-and-output-generation</a>  (<a href="lectures/08-php-http-and-output-generation.md">md</a>)
│   ├── ✅ <a href="lectures/09-form-processing-in-php.pdf">09-form-processing-in-php</a>  (<a href="lectures/09-form-processing-in-php.md">md</a>)
│   ├── ✅ <a href="lectures/10-data-storage-in-php.pdf">10-data-storage-in-php</a>  (<a href="lectures/10-data-storage-in-php.md">md</a>)
│   ├── ✅ <a href="lectures/11-sessions-and-authentication.pdf">11-sessions-and-authentication</a>  (<a href="lectures/11-sessions-and-authentication.md">md</a>)
│   ├── ✅ <a href="lectures/12-ajax-with-php.pdf">12-ajax-with-php</a>  (<a href="lectures/12-ajax-with-php.md">md</a>)
│   └── ✅ <a href="lectures/13-design-patterns-and-outlook.pdf">13-design-patterns-and-outlook</a>  (<a href="lectures/13-design-patterns-and-outlook.md">md</a>)
│
├── <b>practices/</b>  <i>12 summaries (PDF + md) + code</i>
│   ├── ✅ <a href="practices/01-javascript-basics-and-dom.pdf">01-javascript-basics-and-dom</a>  (<a href="practices/01-javascript-basics-and-dom.md">md</a>)
│   ├── ✅ <a href="practices/01-javascript-basics-and-dom-input-to-page">01-javascript-basics-and-dom-input-to-page/</a>
│   │   ├── ✅ <a href="practices/01-javascript-basics-and-dom-input-to-page/first.js">first.js</a>
│   │   └── ✅ <a href="practices/01-javascript-basics-and-dom-input-to-page/index.html">index.html</a>
│   ├── ✅ <a href="practices/01-javascript-basics-and-dom-my-solutions">01-javascript-basics-and-dom-my-solutions/</a>  <i>6 files</i>
│   ├── ✅ <a href="practices/01-javascript-basics-and-dom-temperature-list-in-class">01-javascript-basics-and-dom-temperature-list-in-class/</a>
│   │   ├── ✅ <a href="practices/01-javascript-basics-and-dom-temperature-list-in-class/index.html">index.html</a>
│   │   └── ✅ <a href="practices/01-javascript-basics-and-dom-temperature-list-in-class/index.js">index.js</a>
│   ├── ✅ <a href="practices/02-javascript-loops-tables-and-dom-output.pdf">02-javascript-loops-tables-and-dom-output</a>  (<a href="practices/02-javascript-loops-tables-and-dom-output.md">md</a>)
│   ├── ✅ <a href="practices/02-javascript-loops-tables-and-dom-output-array-exercises">02-javascript-loops-tables-and-dom-output-array-exercises/</a>
│   │   ├── ✅ <a href="practices/02-javascript-loops-tables-and-dom-output-array-exercises/index.html">index.html</a>
│   │   └── ✅ <a href="practices/02-javascript-loops-tables-and-dom-output-array-exercises/index.js">index.js</a>
│   ├── ✅ <a href="practices/02-javascript-loops-tables-and-dom-output-my-solutions">02-javascript-loops-tables-and-dom-output-my-solutions/</a>
│   │   ├── ✅ <a href="practices/02-javascript-loops-tables-and-dom-output-my-solutions/groupTestExample2">groupTestExample2/</a>
│   │   │   ├── ✅ <a href="practices/02-javascript-loops-tables-and-dom-output-my-solutions/groupTestExample2/index.html">index.html</a>
│   │   │   └── ✅ <a href="practices/02-javascript-loops-tables-and-dom-output-my-solutions/groupTestExample2/index.js">index.js</a>
│   │   └── ✅ <a href="practices/02-javascript-loops-tables-and-dom-output-my-solutions/tasks3-6-9">tasks3-6-9/</a>
│   │       ├── ✅ <a href="practices/02-javascript-loops-tables-and-dom-output-my-solutions/tasks3-6-9/index.html">index.html</a>
│   │       └── ✅ <a href="practices/02-javascript-loops-tables-and-dom-output-my-solutions/tasks3-6-9/index.js">index.js</a>
│   ├── ✅ <a href="practices/03-event-handling-and-arrays-of-objects.pdf">03-event-handling-and-arrays-of-objects</a>  (<a href="practices/03-event-handling-and-arrays-of-objects.md">md</a>)
│   ├── ✅ <a href="practices/03-event-handling-and-arrays-of-objects-movie-filter-in-class">03-event-handling-and-arrays-of-objects-movie-filter-in-class/</a>
│   │   ├── ✅ <a href="practices/03-event-handling-and-arrays-of-objects-movie-filter-in-class/index.html">index.html</a>
│   │   └── ✅ <a href="practices/03-event-handling-and-arrays-of-objects-movie-filter-in-class/index.js">index.js</a>
│   ├── ✅ <a href="practices/03-event-handling-and-arrays-of-objects-my-solutions">03-event-handling-and-arrays-of-objects-my-solutions/</a>
│   │   ├── ✅ <a href="practices/03-event-handling-and-arrays-of-objects-my-solutions/groupTestExample3">groupTestExample3/</a>
│   │   │   ├── ✅ <a href="practices/03-event-handling-and-arrays-of-objects-my-solutions/groupTestExample3/index.html">index.html</a>
│   │   │   └── ✅ <a href="practices/03-event-handling-and-arrays-of-objects-my-solutions/groupTestExample3/index.js">index.js</a>
│   │   └── ✅ <a href="practices/03-event-handling-and-arrays-of-objects-my-solutions/task2-3-8">task2-3-8/</a>
│   │       ├── ✅ <a href="practices/03-event-handling-and-arrays-of-objects-my-solutions/task2-3-8/index.html">index.html</a>
│   │       └── ✅ <a href="practices/03-event-handling-and-arrays-of-objects-my-solutions/task2-3-8/index.js">index.js</a>
│   ├── ✅ <a href="practices/04-hangman-dom-game.pdf">04-hangman-dom-game</a>  (<a href="practices/04-hangman-dom-game.md">md</a>)
│   ├── ✅ <a href="practices/04-hangman-dom-game-in-class">04-hangman-dom-game-in-class/</a>
│   │   ├── ✅ <a href="practices/04-hangman-dom-game-in-class/index.css">index.css</a>
│   │   ├── ✅ <a href="practices/04-hangman-dom-game-in-class/index.html">index.html</a>
│   │   ├── ✅ <a href="practices/04-hangman-dom-game-in-class/index.js">index.js</a>
│   │   └── ✅ <a href="practices/04-hangman-dom-game-in-class/words.js">words.js</a>
│   ├── ✅ <a href="practices/04-hangman-dom-game-own-version">04-hangman-dom-game-own-version/</a>
│   │   ├── ✅ <a href="practices/04-hangman-dom-game-own-version/index.css">index.css</a>
│   │   ├── ✅ <a href="practices/04-hangman-dom-game-own-version/index.html">index.html</a>
│   │   ├── ✅ <a href="practices/04-hangman-dom-game-own-version/index.js">index.js</a>
│   │   └── ✅ <a href="practices/04-hangman-dom-game-own-version/words.js">words.js</a>
│   ├── ✅ <a href="practices/04-hangman-dom-game-tic-tac-toe">04-hangman-dom-game-tic-tac-toe/</a>
│   │   ├── ✅ <a href="practices/04-hangman-dom-game-tic-tac-toe/index.html">index.html</a>
│   │   └── ✅ <a href="practices/04-hangman-dom-game-tic-tac-toe/index.js">index.js</a>
│   ├── ✅ <a href="practices/05-forms-and-event-delegation.pdf">05-forms-and-event-delegation</a>  (<a href="practices/05-forms-and-event-delegation.md">md</a>)
│   ├── ✅ <a href="practices/05-forms-and-event-delegation-pixel-art-editor">05-forms-and-event-delegation-pixel-art-editor/</a>
│   │   ├── ✅ <a href="practices/05-forms-and-event-delegation-pixel-art-editor/index.css">index.css</a>
│   │   ├── ✅ <a href="practices/05-forms-and-event-delegation-pixel-art-editor/index.html">index.html</a>
│   │   └── ✅ <a href="practices/05-forms-and-event-delegation-pixel-art-editor/index.js">index.js</a>
│   ├── ✅ <a href="practices/06-canvas-games.pdf">06-canvas-games</a>  (<a href="practices/06-canvas-games.md">md</a>)
│   ├── ✅ <a href="practices/06-canvas-games-flappy-bird-in-class">06-canvas-games-flappy-bird-in-class/</a>  <i>5 files</i>
│   ├── ✅ <a href="practices/06-canvas-games-flappy-bird-own-version">06-canvas-games-flappy-bird-own-version/</a>  <i>5 files</i>
│   ├── ✅ <a href="practices/07-php-basics.pdf">07-php-basics</a>  (<a href="practices/07-php-basics.md">md</a>)
│   ├── ✅ <a href="practices/07-php-basics-arrays-and-category-form">07-php-basics-arrays-and-category-form/</a>
│   │   └── ✅ <a href="practices/07-php-basics-arrays-and-category-form/index.php">index.php</a>
│   ├── ✅ <a href="practices/07-php-basics-group-test-example">07-php-basics-group-test-example/</a>
│   │   └── ✅ <a href="practices/07-php-basics-group-test-example/index.php">index.php</a>
│   ├── ✅ <a href="practices/07-php-basics-hello-factorial-category-select">07-php-basics-hello-factorial-category-select/</a>
│   │   ├── ✅ <a href="practices/07-php-basics-hello-factorial-category-select/01">01/</a>
│   │   │   └── ✅ <a href="practices/07-php-basics-hello-factorial-category-select/01/index.php">index.php</a>
│   │   ├── ✅ <a href="practices/07-php-basics-hello-factorial-category-select/03">03/</a>
│   │   │   └── ✅ <a href="practices/07-php-basics-hello-factorial-category-select/03/index.php">index.php</a>
│   │   ├── ✅ <a href="practices/07-php-basics-hello-factorial-category-select/06">06/</a>
│   │   │   └── ✅ <a href="practices/07-php-basics-hello-factorial-category-select/06/index.php">index.php</a>
│   │   └── ✅ <a href="practices/07-php-basics-hello-factorial-category-select/hello.html">hello.html</a>
│   ├── ✅ <a href="practices/08-php-get-parameters-and-validation.pdf">08-php-get-parameters-and-validation</a>  (<a href="practices/08-php-get-parameters-and-validation.md">md</a>)
│   ├── ✅ <a href="practices/08-php-get-parameters-and-validation-color-and-equation">08-php-get-parameters-and-validation-color-and-equation/</a>
│   │   ├── ✅ <a href="practices/08-php-get-parameters-and-validation-color-and-equation/03">03/</a>
│   │   │   └── ✅ <a href="practices/08-php-get-parameters-and-validation-color-and-equation/03/index.php">index.php</a>
│   │   ├── ✅ <a href="practices/08-php-get-parameters-and-validation-color-and-equation/04">04/</a>
│   │   │   └── ✅ <a href="practices/08-php-get-parameters-and-validation-color-and-equation/04/index.php">index.php</a>
│   │   └── ✅ <a href="practices/08-php-get-parameters-and-validation-color-and-equation/index.php">index.php</a>
│   ├── ✅ <a href="practices/08-php-get-parameters-and-validation-group-test-example">08-php-get-parameters-and-validation-group-test-example/</a>
│   │   └── ✅ <a href="practices/08-php-get-parameters-and-validation-group-test-example/index.php">index.php</a>
│   ├── ✅ <a href="practices/09-php-json-file-storage.pdf">09-php-json-file-storage</a>  (<a href="practices/09-php-json-file-storage.md">md</a>)
│   ├── ✅ <a href="practices/09-php-json-file-storage-contacts">09-php-json-file-storage-contacts/</a>  <i>9 files</i>
│   ├── ✅ <a href="practices/09-php-json-file-storage-shop-and-employees">09-php-json-file-storage-shop-and-employees/</a>  <i>8 files</i>
│   ├── ✅ <a href="practices/10-php-crud-contacts.pdf">10-php-crud-contacts</a>  (<a href="practices/10-php-crud-contacts.md">md</a>)
│   ├── ✅ <a href="practices/10-php-crud-contacts-app">10-php-crud-contacts-app/</a>  <i>5 files</i>
│   ├── ✅ <a href="practices/11-php-authentication-and-sessions.pdf">11-php-authentication-and-sessions</a>  (<a href="practices/11-php-authentication-and-sessions.md">md</a>)
│   ├── ✅ <a href="practices/11-php-authentication-and-sessions-contacts-app">11-php-authentication-and-sessions-contacts-app/</a>  <i>15 files</i>
│   ├── ✅ <a href="practices/12-ajax-and-fetch.pdf">12-ajax-and-fetch</a>  (<a href="practices/12-ajax-and-fetch.md">md</a>)
│   └── ✅ <a href="practices/12-ajax-and-fetch-contacts-app">12-ajax-and-fetch-contacts-app/</a>  <i>17 files</i>
│
├── <b>homework/</b>  <i>homework and projects</i>
│   ├── ✅ <a href="homework/iCarRental">iCarRental/</a>  <i>41 files</i>
│   └── ✅ <a href="homework/The%20Kingdom%27s%20Railway%20Network">The Kingdom&#x27;s Railway Network/</a>  <i>31 files</i>
│
├── <b>exams/</b>  <i>exam tasks, solutions and cheat sheets</i>
│   ├── ✅ <a href="exams/end-term-exam-2024-12-18-my-solution">end-term-exam-2024-12-18-my-solution/</a>  <i>37 files</i>
│   ├── ✅ <a href="exams/end-term-practice">end-term-practice/</a>  <i>38 files</i>
│   ├── ✅ <a href="exams/exam-checklist-my-notes.md">exam-checklist-my-notes.md</a>
│   ├── ✅ <a href="exams/javascript-cheat-sheet.js">javascript-cheat-sheet.js</a>
│   ├── ✅ <a href="exams/js-group-test-practice-my-solution">js-group-test-practice-my-solution/</a>  <i>9 files</i>
│   ├── ✅ <a href="exams/php-cheat-sheet.php">php-cheat-sheet.php</a>
│   ├── ✅ <a href="exams/php-group-test-2024-11-my-solution">php-group-test-2024-11-my-solution/</a>  <i>6 files</i>
│   └── ✅ <a href="exams/php-group-test-practice-my-solution">php-group-test-practice-my-solution/</a>  <i>5 files</i>
│
└── 🔒 university/  <i>slides and sheets from the university, not included</i>
</pre>

</details>

---

## 🚀 Getting Started

```bash
# JavaScript tasks: open index.html, or start a small server in the folder
npx serve

# PHP tasks: in the folder with index.php
php -S localhost:8000
```

---

## 🔗 External Resources

| Resource | What it is good for |
|---|---|
| [Lecture website](https://webprogramozas.inf.elte.hu/#!/subjects/webprog-eng) | All 13 lectures of the course, public and in English |
| [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) | The language in detail |
| [PHP Manual](https://www.php.net/manual/en/) | Every function with examples |
| [javascript.info](https://javascript.info/) | Modern JavaScript tutorial |

---

## 📜 Disclaimer

This repository is for learning only. It is a student project, not an official page of ELTE, and not connected to it.

- Slides, exercise sheets, official solutions and exam papers belong to the university and their authors.
- There can be mistakes. Check important things with the official course material.
- Use this material to learn, not to submit it as homework.

---

## 🌟 Star This Repo

If these materials help you, please give this repository a ⭐. It costs one click and helps other students to find it.

Found a mistake? Open an issue, every correction is welcome.

---

<p align="center">
  Made with 🌐 by <a href="https://github.com/ELUCKTRON">ELUCKTRON</a> for computer science students
</p>
