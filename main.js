const grid = document.getElementById("grid");
const categorySelect = document.getElementById("category");

async function fetchCategories() {
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?c=list"
  );
  const data = await res.json();
  categorySelect.innerHTML =
    "<option>All Categories</option>" +
    data.meals.map((c) => `<option>${c.strCategory}</option>`).join("");
}

async function fetchMeals(category = "All Categories") {
  grid.innerHTML = "";
  let list = [];

  if (category !== "All Categories") {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    const data = await res.json();
    list = (data.meals || []).map((m) => ({
      ...m,
      strCategory: category,
    }));
  } else {
    const res = await fetch(
      "https://www.themealdb.com/api/json/v1/1/search.php?s="
    );
    const data = await res.json();
    list = data.meals || [];
  }

  renderMeals(list);
}

function renderMeals(meals) {
  grid.innerHTML = "";
  if (meals.length === 0) {
    grid.innerHTML =
      '<p style="grid-column:1/-1; text-align:center; color:#888;">No meals found.</p>';
    return;
  }

  meals.forEach((m) => {
    grid.innerHTML += `<div class="card">
            <img src="${m.strMealThumb}" alt="${m.strMeal}">
            <div class="info"><h3>${m.strMeal}</h3></div>
          </div>`;
  });
}

categorySelect.addEventListener("change", () =>
  fetchMeals(categorySelect.value)
);

fetchCategories().then(() => fetchMeals());
