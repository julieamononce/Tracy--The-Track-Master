# Introducing Tracy 👋


Tracy-- The Task Master is a simple full-stack CRUD application built to demonstrate how MongoDB, Mongoose, Express, and Node.js work together to store, retrieve, update, and delete data in JSON format.
The project provides a clean and minimal UI where users can manage tasks using a table-based interface.

## Team Info
Team Name: The Task Masters
Team Members: Julie Amon and Noah Gillespie

## Tools & Frameworks Used
### Backend
- Node.js: Using JavaScript for the server
- Express.js: Web server framwork
- MongoDB: NoSQL document database
- Mongoose: Object Data Modeling library to communicate with MongoDB

### Frontend
- HTML + CSS: Simple interface with form and table


## Project Set Up (User Guide)

1. Clone the Repository

   ```bash
   git clone https://github.com/julieamononce/Tracy--The-Track-Master.git
   cd Tracy--The-Tracy-Master
   ```

2. Install Dependencies

   ```bash
   npm install
   ```

3. Start MongoDB
   Start it MongoDB using this in the terminal

   ```bash
   brew services start mongodb-community
   ```

4. Run the Server
   Start the backend
   ```bash
   node app.js
   ```

5. Open the App
   Use the link the terminal gives you. Press Control simultaniously as you click on the link

## How to Use the APP
   The app supports all four CRUD operations.
   It can CREATE, READ, UPDATE, and DELETE

   1. CREATE- Adding a Task
   Once the localhost is running, you will be able to add a Task Title, additinally you'll be able to add a optional category, then press the Add Task Button

   2. READ - Viewing All Tasks
   Once a task title has been added, the table will automaticall load all tasks

   3. UPDATE- Completed Status
   Once you've completed a task you can press the toggle to switch between complete and incomplete.
   In addition to flipping between complete/incomplete, you can edit your input fields by pressing the Edit Button.
   After making an Edit, you can save it or cancel your change.

   4. DELETE= Remove a Task
   After having some tasks, you can delete them by clicking the delete button which will remove the document from the UI and from the MongoDB.

