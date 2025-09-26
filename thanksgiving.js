const thanksgivingMeal = {
    starter: {
        fruit: "honeydew melon",
        wine: "moscato",
        calories: 180
    },
    entree: {
        meat: "Turkey",
        alt: "Stuffed green peppers",
        vegetables: {
            potatoes: "Creamed mashed potatoes",
            greens: "French beans",
            salad: "Radacchio"
        },
        sides: {
            bread: "garlic bread rolls",
            pasta: "Macaroni and Cheese"
        },
        calories: 450
    },
    dessert: {
        ice_cream: "pumpkin-vanilla",
        cake: "frosted pumpkin pie",
        calories: 300
    },
    total_cost: 25.0,
    senior_discount: .10,
    prettyPrint: function() {
        let menuStr = `Start your meal with ${this.starter.fruit}, a glass of ${this.starter.moscato} .
            Help yourself to ${this.entree.meat} or ${this.entree.alt}, with ${this.entree.vegetables["salad"]}, ${this.entree.vegetables["greens"]} and ${this.entree.vegetables["potatoes"]}. 
            Have a side! Plenty of ${this.entree.sides["bread"]} and ${this.entree.sides["pasta"]}. Finish your meal 
            with a sweet - ${this.dessert.ice_cream} ice-cream, or ${this.dessert.cake}.`;
        return menuStr;
    },
    totalPrice(isSenior) {
        if (isSenior) {
            let total = this.total_cost - (this.total_cost * this.senior_discount);
            return total;
        }
        else {
            let total = this.total_cost;
            return total;
        }
    },
    totalCalories: function() {
        return (this.starter.calories + this.entree.calories + this.dessert.calories);
    },
    caloriesFrom: function(indicator) {
        if (indicator == "starter") {
            return (this.starter.calories);
        }
        else if (indicator == "entree") {
            return (this.entree.calories);
        }
        else {
            return (this.dessert.calories);
        }
    }
};

let greeting = document.querySelector(".greeting");
let meal = document.querySelector(".fullMeal");
let price = document.querySelector(".priceInfo");
let calorie = document.querySelector(".calorieInfo");

greeting.textContent = "Enjoy Your Thanksgiving This Year!";

let displayMenu = thanksgivingMeal.prettyPrint();
meal.textContent = displayMenu;

let seniorAmt = thanksgivingMeal.totalPrice(true);
let adultAmt = thanksgivingMeal.totalPrice(false);
price.textContent = `Seniors get a 10% discount, the total cost for your Thanksgiving meal? Adults: $${adultAmt}, Seniors: $${seniorAmt}.`;

let calorieTotal = thanksgivingMeal.totalCalories();

let starterCalories = thanksgivingMeal.caloriesFrom("starter");
let entreeCalories = thanksgivingMeal.caloriesFrom("entree");
let dessertCalories = thanksgivingMeal.caloriesFrom("dessert");

calorie.textContent = `Worried about calories? Total damage is ${calorieTotal} (starter: ${starterCalories}, entree: ${entreeCalories}, dessert: ${dessertCalories})`;