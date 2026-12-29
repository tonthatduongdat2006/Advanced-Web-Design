async function fetchFoodData() {
  try {
    const apiUrl = 'https://dummyjson.com' + '/recipes';
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    const foodData = data.recipes;

    foodData.forEach(({ id, name, caloriesPerServing, cuisine, ingredients }) => {
      console.log(`ID: ${id}`);
      console.log(`Name: ${name}`);
      console.log(`Calories: ${caloriesPerServing}`);
      console.log(`Cuisine: ${cuisine}`);
      console.log(`Ingredients: ${ingredients.join(', ')}`);
      console.log('----------------------------');
    });

  } catch (error) {
    console.error('Error fetching food data:', error);
  }
}

fetchFoodData();
