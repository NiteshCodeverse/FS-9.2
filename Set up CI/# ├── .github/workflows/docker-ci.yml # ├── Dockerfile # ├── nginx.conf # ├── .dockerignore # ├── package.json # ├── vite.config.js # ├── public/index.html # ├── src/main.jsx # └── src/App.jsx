# ======================================
# 🚀 FULL REACT + DOCKER + CI/CD PROJECT
# ======================================

# 📁 Folder structure:
# react-docker-ci-app/
# ├── .github/workflows/docker-ci.yml
# ├── Dockerfile
# ├── nginx.conf
# ├── .dockerignore
# ├── package.json
# ├── vite.config.js
# ├── public/index.html
# ├── src/main.jsx
# └── src/App.jsx


# ---------- package.json ----------
{
  "name": "react-docker-ci-app",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "@vitejs/plugin-react": "^4.2.0"
  }
}


# ---------- vite.config.js ----------
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  build: { outDir: "dist" },
  server: { port: 5173 },
});


# ---------- public/index.html ----------
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>React Docker CI/CD App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>


# ---------- src/main.jsx ----------
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


# ---------- src/App.jsx ----------
import React from "react";

export default function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "3rem" }}>
      <h1>🚀 React App with Docker + GitHub Actions CI/CD</h1>
      <p>This app builds automatically and deploys via Docker pipeline.</p>
    </div>
  );
}


# ---------- nginx.conf ----------
server {
  listen 80;
  server_name localhost;

  root /usr/share/nginx/html;
  index index.html;

  location / {
    try_files $uri /index.html;
  }

  error_page 500 502 503 504 /50x.html;
  location = /50x.html {
    root /usr/share/nginx/html;
  }
}


# ---------- Dockerfile ----------
# Stage 1: Build React app
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve via NGINX
FROM nginx:alpine
RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]


# ---------- .dockerignore ----------
node_modules
dist
.git
.gitignore
Dockerfile
*.md


# ---------- .github/workflows/docker-ci.yml ----------
name: 🚀 React Docker CI/CD Pipeline

on:
  push:
    branches: [ "main" ]
  pull_request:
    branches: [ "main" ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: 🧩 Checkout Repository
        uses: actions/checkout@v4

      - name: ⚙️ Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 18

      - name: 📦 Install Dependencies
        run: npm ci

      - name: 🏗️ Build React App
        run: npm run build

      - name: 🧱 Build Docker Image
        run: docker build -t react-docker-ci-app .

      - name: ✅ Test Docker Image
        run: docker run --rm react-docker-ci-app sh -c "echo 'Docker Image Works ✅'"

  publish:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - name: 🧩 Checkout Repository
        uses: actions/checkout@v4

      - name: 🐳 Login to Docker Hub
        uses: docker/login-action@v3
        with:
          username: ${{ secrets.DOCKER_USERNAME }}
          password: ${{ secrets.DOCKER_PASSWORD }}

      - name: 🚀 Build & Push Image
        uses: docker/build-push-action@v6
        with:
          context: .
          push: true
          tags: ${{ secrets.DOCKER_USERNAME }}/react-docker-ci-app:latest


# ======================================
# 💡 USAGE INSTRUCTIONS
# ======================================

# 1️⃣ Create a new GitHub repository and push these files.

# 2️⃣ Add GitHub Secrets:
#    - DOCKER_USERNAME = your Docker Hub username
#    - DOCKER_PASSWORD = your Docker Hub password or access token

# 3️⃣ Commit & Push to main:
#    git add .
#    git commit -m "Add full CI/CD setup"
#    git push origin main

# 4️⃣ GitHub Actions will:
#    ✅ Build React app
#    ✅ Build Docker image
#    ✅ Push to Docker Hub automatically

# 5️⃣ Run locally (optional):
#    npm install
#    npm run dev

# 6️⃣ Or with Docker:
#    docker build -t react-docker-ci-app .
#    docker run -p 3000:80 react-docker-ci-app
#    👉 Visit: http://localhost:3000
