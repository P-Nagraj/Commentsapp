# Comments App

## Overview

Comments App is a responsive React application that allows users to add, like, and delete comments. The application demonstrates core React concepts such as state management, event handling, conditional rendering, list rendering, and component-based architecture.

## Features

* Add new comments
* Display total comments count
* Like and unlike comments
* Delete comments
* Display comment timestamps using `date-fns`
* Responsive design for mobile, tablet, and desktop devices
* Dynamic colored initials for comment authors

## Technologies Used

* React.js
* JavaScript (ES6+)
* CSS3
* UUID
* date-fns

## Project Structure

```text
src/
├── App.js
├── App.css
└── components/
    ├── Comments/
    │   ├── index.js
    │   └── index.css
    └── CommentsItem/
        ├── index.js
        └── index.css
```

## Installation

1. Clone the repository

```bash
git clone <repository-url>
```

2. Navigate to the project folder

```bash
cd comments-app
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm start
```

## Functionality

### Add Comment

Users can enter their name and comment. Upon submission, a new comment is added to the list and the comment count is updated.

### Like Comment

Users can like or unlike any comment by clicking the Like button.

### Delete Comment

Users can remove comments using the Delete button.

### Timestamp

Each comment displays how long ago it was posted using the `formatDistanceToNow` function from the `date-fns` package.

## Learning Outcomes

This project demonstrates:

* React Class Components
* State Management using `setState`
* Event Handling
* Form Handling
* Conditional Rendering
* Array Methods (`map`, `filter`)
* Props and Component Communication
* Responsive UI Design

## Future Enhancements

* Edit comments
* Persistent storage using Local Storage
* Backend integration
* User authentication
* Reply to comments functionality

## Author

David

System Engineer | React Developer
