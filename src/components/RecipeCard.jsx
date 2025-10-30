import React from 'react'

const DIFFICULTY_COLORS = {
  Easy: '#16a34a',
  Medium: '#f59e0b',
  Hard: '#ef4444'
}

export default function RecipeCard({
  name,
  cookingTime,
  difficulty,
  description,
  image,
  ingredients,
  dietaryTags
}) {
  const fallback = '/fallback.jpg'
  const difficultyColor = DIFFICULTY_COLORS[difficulty] || '#6b7280'

  return (
    <article className="recipe-card" aria-label={`Recipe card: ${name}`}>
      <div className="media">
        <img
          src={image || fallback}
          alt={name}
          onError={(e) => { if (e?.target) e.target.src = fallback }}
          className="recipe-image"
        />
        <div className="badge" style={{ background: difficultyColor }}>
          {difficulty}
        </div>
      </div>

      <div className="content">
        <h3 className="title">{name}</h3>
        <p className="meta">⏱ {cookingTime}</p>
        <p className="desc">{description}</p>

        {ingredients && ingredients.length > 0 && (
          <div className="section">
            <h4>Ingredients</h4>
            <ul>
              {ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
            </ul>
          </div>
        )}

        {dietaryTags && dietaryTags.length > 0 && (
          <div className="tags">
            {dietaryTags.map((t, i) => (
              <span key={i} className={`tag tag-${t.toLowerCase().replace(/[^a-z]/g, '-')}`}>
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
