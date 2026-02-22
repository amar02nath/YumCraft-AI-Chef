# YumCraft: AI Recipe Architect 🍳

YumCraft is a modern web application that transforms your kitchen ingredients into culinary masterpieces using advanced AI. Simply type in the key ingredients you have on hand, and YumCraft will design creative, professional recipes tailored to your inventory.

## ✨ Features

- **Smart Ingredient Search**: Real-time suggestions as you type, making it easy to build your "kitchen list."
- **AI-Powered Culinary Logic**: The AI understands flavor profiles and assumes you have basic pantry staples (salt, pepper, oil, etc.), so you only need to focus on the main ingredients.
- **Detailed Recipe Cards**: Get complete instructions, prep/cook times, serving sizes, and difficulty levels for every creation.
- **Elegant, Minimalist UI**: A clean, "warm organic" design that makes cooking feel like a premium experience.
- **Mobile Responsive**: Access your recipes on your phone while you're at the stove.

## 🛠️ Tech Stack

- **Frontend**: React 19
- **Styling**: Tailwind CSS 4
- **Animations**: Motion (formerly Framer Motion)
- **Icons**: Lucide React
- **AI Integration**: Generative AI API
- **Build Tool**: Vite

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- An API Key for the AI service

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/yumcraft.git
   cd yumcraft
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your environment variables:
   Create a `.env` file in the root directory and add your API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`.

## 📖 How to Use

1. **Add Ingredients**: Use the search bar to add the main items you want to cook with (e.g., "Chicken", "Spinach", "Cream").
2. **Generate**: Click the "Generate Recipes" button.
3. **Explore**: Browse the AI-crafted menu. Click on any recipe to see the full ingredients list and step-by-step instructions.

## 📝 License

This project is licensed under the Apache-2.0 License.
