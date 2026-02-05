// Select container
const recipeContainer = document.querySelector("#recipe-container");

const recipes = [
  { id: 1, title: "Pasta Alfredo", time: 25, difficulty: "easy", description: "Creamy pasta with garlic and cheese", category: "pasta" },
  { id: 2, title: "Chicken Curry", time: 60, difficulty: "medium", description: "Spicy Indian-style chicken curry", category: "curry" },
  { id: 3, title: "Veg Salad", time: 15, difficulty: "easy", description: "Fresh vegetable salad", category: "salad" },
  { id: 4, title: "Beef Steak", time: 70, difficulty: "hard", description: "Juicy grilled steak", category: "meat" },
  { id: 5, title: "Paneer Butter Masala", time: 45, difficulty: "medium", description: "Creamy paneer curry", category: "curry" },
  { id: 6, title: "Ramen", time: 35, difficulty: "medium", description: "Japanese noodle soup", category: "noodles" },
  { id: 7, title: "Fish Fry", time: 50, difficulty: "hard", description: "Crispy fried fish", category: "seafood" },
  { id: 8, title: "Chocolate Cake", time: 90, difficulty: "hard", description: "Rich chocolate dessert", category: "dessert" }
];

const createRecipeCard = (recipe) => `
  <div class="recipe-card" data-id="${recipe.id}">
    <h3>${recipe.title}</h3>
    <div class="recipe-meta">
      <span>⏱️ ${recipe.time} min</span>
      <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
    </div>
    <p>${recipe.description}</p>
  </div>
`;

const renderRecipes = (list) => {
  recipeContainer.innerHTML = list.map(createRecipeCard).join("");
};

renderRecipes(recipes);
