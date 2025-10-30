import React from 'react'
import RecipeCard from './components/RecipeCard'

const sampleRecipes = [
  {
    name: 'Tomato Basil Pasta',
    cookingTime: '20 mins',
    difficulty: 'Easy',
    description: 'Fresh tomatoes, basil and garlic come together for a quick pasta.',
    image: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?auto=format&fit=crop&w=800&q=60',
    ingredients: ['Pasta', 'Tomatoes', 'Basil', 'Garlic', 'Olive oil'],
    dietaryTags: ['Vegetarian']
  },
  {
    name: 'Chickpea Curry',
    cookingTime: '35 mins',
    difficulty: 'Medium',
    description: 'Hearty chickpea curry with warming spices and coconut milk.',
    image: 'https://example.com/missing-image.jpg', // intentionally broken
    ingredients: ['Chickpeas', 'Onion', 'Tomato', 'Coconut milk', 'Spices'],
    dietaryTags: ['Vegan', 'Gluten-Free']
  },
  {
    name: 'Beef Wellington (mini)',
    cookingTime: '90 mins',
    difficulty: 'Hard',
    description: 'A classic showstopper — mini versions are easier but still advanced.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=60'
    // no ingredients -> tests conditional rendering
  },
  {
    name: 'Avocado Toast',
    cookingTime: '10 mins',
    difficulty: 'Easy',
    description: 'Simple and nutritious toasted bread with seasoned avocado.',
    // no image -> tests fallback
    ingredients: ['Bread', 'Avocado', 'Lemon', 'Salt', 'Pepper'],
    dietaryTags: ['Vegan']
  },
  {
    name: 'Gluten-Free Pancakes',
    cookingTime: '25 mins',
    difficulty: 'Medium',
    description: 'Fluffy pancakes made with gluten-free flour.',
    image: 'https://images.unsplash.com/photo-1559628233-8e7e1b2b1f14?auto=format&fit=crop&w=800&q=60',
    ingredients: ['GF Flour', 'Milk', 'Egg', 'Baking powder'],
    dietaryTags: ['Gluten-Free']
  }
]

export default function App(){
  return (
    <main className="app">
      <header>
        <h1>Recipe Cards</h1>
        <p className="subtitle">React + Vite — image fallback, conditional rendering, and difficulty colors</p>
      </header>

      <section className="grid">
        {sampleRecipes.map((r, i) => <RecipeCard key={i} {...r} />)}
      </section>

      <footer className="footer">Built with React + Vite</footer>
    </main>
  )
}
