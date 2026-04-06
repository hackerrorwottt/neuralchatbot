# 🚀 Cyberpunk Neural Image Generator

An AI-powered web application that converts text prompts into stunning images using **Stable Diffusion XL 1.0**.

## ✨ Features
- **Modern Cyberpunk UI**: Glitch effects, neon gradients, and immersive grid backgrounds.
- **AI Integration**: Custom logic for Hugging Face Inference API.
- **Fast Development**: Built with React + Vite.

## 🛠 Local Setup
1. Clone the repository.
2. Install dependencies: `npm install`
3. Add your Hugging Face Token to `.env`:
   ```env
   VITE_HF_TOKEN=your_token_here
   ```
4. Run locally: `npm run dev`

## 🌐 Deploy to GitHub Pages
1. Create a new repository on GitHub (e.g., `imagebot`).
2. Link your local repo and push:
   ```zsh
   git remote add origin https://github.com/YOUR_USERNAME/imagebot.git
   git branch -M main
   git push -u origin main
   ```
3. Deploy to GitHub Pages:
   ```zsh
   npm run deploy
   ```
   The site will be live at `https://YOUR_USERNAME.github.io/imagebot/`

## 🔒 Security Note
The `.env` file is listed in `.gitignore` by default. For GitHub Pages, you might need to add the `VITE_HF_TOKEN` as a Secret if you use CI/CD, but for a simple `gh-pages` deploy, the `.env` value will be bundled into the `dist/` folder.
