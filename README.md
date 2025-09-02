task-manager/
# Task Manager

## Setup & Installation

### Prerequisites
- Node.js 
- npm 

### Backend Setup
1. Navigate to the backend folder:
   ```sh
   cd Adi_Mesika_helfy_task/backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the backend server:
   ```sh
   npm start
   ```
   The backend will run on [http://localhost:4000](http://localhost:4000) by default.

### Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```sh
   cd Adi_Mesika_helfy_task/frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the frontend app:
   ```sh
   npm start
   ```
   The frontend will run on [http://localhost:3000](http://localhost:3000) by default.

## How to Run Both Frontend and Backend
- Open two terminal tabs:
  - In one, run the backend as described above.
  - In the other, run the frontend.


## API
- `GET /api/tasks` —  Get all tasks
- `POST /api/tasks` —  Create a new task
- `PUT /api/tasks/:id` — Update task
- `DELETE /api/tasks/:id` — Delete task
- `PATCH /api/tasks/:id/toggle` — Toggle task completion status

## Notes
- Backend: Node.js/Express, in-memory storage
- Frontend: React (Create React App)
- No authentication
- Time spent: Backend ~2h, Frontend ~3h, Docs ~30m
