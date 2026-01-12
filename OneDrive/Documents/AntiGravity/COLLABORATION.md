# Collaborating on PharmaRegEz

This project is hosted on GitHub at: **https://github.com/PharmaRegUSA/my-react-app**

To make this project available to your team for editing and integration, follow these steps.

## 1. Invite Team Members
1. Go to your repository on GitHub.
2. Click **Settings** > **Collaborators**.
3. Click **Add people** and enter the email addresses or GitHub usernames of your team members.
4. They will receive an invitation to access the repository.

## 2. Developer Setup (For Your Team)
Once they have access, they can set up the project locally:

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- Git

### Installation
1. **Clone the repository**:
   ```bash
   git clone https://github.com/PharmaRegUSA/my-react-app.git
   cd my-react-app
   ```

2. **Install Frontend Dependencies**:
   ```bash
   cd frontend
   npm install
   ```

3. **Install Backend Dependencies**:
   ```bash
   cd ../backend
   python -m venv venv
   source venv/bin/activate  # On Windows: .\venv\Scripts\activate
   pip install -r requirements.txt
   ```

### Running the App
- **Frontend**: `npm run dev` (in `frontend/`) - Runs at `http://localhost:5173`
- **Backend**: `uvicorn main:app --reload` (in `backend/`) - Runs at `http://localhost:8000`

## 3. Contribution Workflow
To avoid conflicts, use the standard Branch-Pull Request workflow:

1. **Pull latest changes**: `git pull origin main`
2. **Create a branch**: `git checkout -b feature/my-new-feature`
3. **Make changes** and commit:
   ```bash
   git add .
   git commit -m "Added new feature X"
   ```
4. **Push to GitHub**: `git push origin feature/my-new-feature`
5. **Open a Pull Request (PR)** on GitHub to merge your changes into `main`.

## 4. Current Status
The project currently includes:
- **Marketing Website**: Public landing page.
- **App Dashboard**: Secure regulatory tools behind `/app`.
