let mealPlate = [];
let totalCalories = 0;

const NINJAAPIKEY = "oh2RYu9hq6OFbwqIhauUMLgr2kZK27ntMkXUoeh6Q=="; // Replace with your actual API key

/* ================= FETCH CALORIES ================= */
async function getCalories(foodName){

    try{

        const response = await fetch(
            `https://api.calorieninjas.com/v1/nutrition?query=${foodName}`,
            {
                headers: {
                    "X-Api-Key": NINJAAPIKEY
                }
            }
        );

        if(!response.ok){

            const errorText = await response.text();
            console.error("API Error:", errorText);

            alert("API Error: " + errorText);
            return null;
        }

        const data = await response.json();

        if(!data.items || data.items.length === 0){
            return null;
        }

        return data.items[0].calories;

    }catch(error){
        console.error("Fetch Failed:", error);
        alert("Network error");
        return null;
    }
}


/* ================= ADD FOOD ================= */
async function addFood(){

    const input = document.getElementById("foodInput");
    const foodName = input.value.trim();

    if(!foodName) return;

    input.placeholder = "Fetching calories...";

    const calories = await getCalories(foodName);

    input.placeholder = "Enter food name";

    if(calories === null){
        alert("Food not found!");
        return;
    }

    const foodItem = {
        id: Date.now(),
        name: foodName,
        calories: calories
    };

    mealPlate.push(foodItem);
    totalCalories += calories;

    renderMeal();

    input.value = "";
}


/* ================= REMOVE FOOD ================= */
function removeFood(id){

    const item = mealPlate.find(f => f.id === id);

    if(!item) return;

    totalCalories -= item.calories;

    mealPlate = mealPlate.filter(f => f.id !== id);

    renderMeal();
}


/* ================= DISPLAY MEAL ================= */
function renderMeal(){

    const list = document.getElementById("mealList");
    list.innerHTML = "";

    mealPlate.forEach(food => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${food.name} - ${food.calories} kcal
            <button onclick="removeFood(${food.id})">❌</button>
        `;

        list.appendChild(li);
    });

    document.getElementById("totalCalories")
        .textContent = Math.round(totalCalories);
}