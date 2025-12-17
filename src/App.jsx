import { useState } from 'react'
import './App.css'

function App() {
  const [recipes, setRecipes] = useState([])
  const [name, setName] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [image, setImage] = useState(null)
  const [search, setSearch] = useState('')

  
  const addRecipe = () => {
    if (!name || !ingredients) return

    setRecipes([
      ...recipes,
      { id: Date.now(), name, ingredients, image }
    ])

    setName('')
    setIngredients('')
    setImage(null)
  }

  
  const deleteRecipe = (id) => {
    setRecipes(recipes.filter(r => r.id !== id))
  }

  
  const filteredRecipes = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div id="root">
      <h1>🍽️ Recipe Management System</h1>

      {}
      <div className="card">
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      
      <div className="card">
        <h2>Add Recipe</h2>
        <input
          type="text"
          placeholder="Recipe name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />
        <textarea
          placeholder="Ingredients"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
        />
        <br /><br />
        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setImage(URL.createObjectURL(e.target.files[0]))
          }
        />
        <br /><br />
        <button onClick={addRecipe}>Add Recipe</button>
      </div>

      {}
      <div className="card">
        <h2>Recipes</h2>
        {filteredRecipes.length === 0 && <p>No recipes found</p>}

        {filteredRecipes.map(recipe => (
          <div key={recipe.id} className="card">
            <h3>{recipe.name}</h3>
            <p>{recipe.ingredients}</p>
            {recipe.image && (
              <img
                src={recipe.image}
                alt={recipe.name}
                style={{ maxWidth: '200px', display: 'block', marginTop: '10px' }}
              />
            )}
            <button onClick={() => deleteRecipe(recipe.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
