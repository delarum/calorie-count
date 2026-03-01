let mealPlate = [];
let totalCalories = 0;
const NINJAAPIKEY = "Zpq4K39mGG0J1SLHfQLCexJmoy0Estpn3XLZDm9u";

/* Fetch api bcalorie counter  */
async function getCalories(foodName){

    const response = await fetch("https://api.calorieninjas.com/v1/recipe?query=");
    const data = await response.json();

    return data[foodName.toLowerCase()] || null;
}