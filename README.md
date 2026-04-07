# Activity Tracker – Hackathon Level-2

## Project Description

The **Activity Tracker** is a front-end web application created for the Hackathon **Level-2: Interactivity Implementation** challenge.
This project demonstrates how a static user interface can be converted into an **interactive application** using JavaScript.

Users can view a list of activities and mark them as **completed**. The application updates the **progress count dynamically** without refreshing the page.

---

## Objective

The goal of this project is to implement **basic front-end interactivity** using JavaScript by allowing users to:

* View activities dynamically
* Mark activities as completed
* Track progress in real time
* Update UI instantly using event handling

No backend or database is used in this project.

---

## Features

* Dynamic display of activity list
* Mark activities as completed using checkboxes
* Real-time progress update
* Instant UI changes without page reload
* Clean separation of HTML, CSS, and JavaScript files
* Beginner-friendly implementation

---

## Technologies Used

* **HTML** – Structure of the application
* **CSS** – Styling and layout
* **JavaScript** – Interactivity and DOM manipulation
* **GitHub** – Source code hosting

---

## Project Folder Structure

activity-tracker/

index.html – Main user interface

style.css – Styling of the application

script.js – JavaScript logic for interactivity

README.md – Project documentation

images/ – Screenshots of the application (optional)

---

## How the Application Works

1. Activities are stored in a **JavaScript array**.
2. The activities are displayed dynamically on the web page.
3. Each activity has a checkbox.
4. When a user marks an activity as completed:

   * The activity status changes
   * The UI updates instantly
   * The progress count is recalculated.

Example progress display:

3 out of 5 activities completed

---

## Example Activity Data

```javascript
let activities = [
 { id:1, name:"Morning Exercise", completed:false },
 { id:2, name:"Study JavaScript", completed:false },
 { id:3, name:"Complete Assignment", completed:false }
];
```

---

## Screenshots

(Add your project screenshots here)

Example:

![App Screenshot](images/screenshot.png)

---

## Future Improvements

* Add **progress bar visualization**
* Store progress using **Local Storage**
* Allow users to **add new activities**
* Create a **React version of the application**

---

## How to Run the Project

1. Clone the repository
2. Open the project folder
3. Run the `index.html` file in any web browser

Install node.js  or backend setup is required.

---

## Author

Created as part of the **Hackathon Level-2 Interactivity Implementation Challenge**.
