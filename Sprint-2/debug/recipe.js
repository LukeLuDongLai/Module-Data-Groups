// Predict and explain first...
// My prediction: bruschetta serves 2
//                ingredients:
//                ...something I'm not sure
// maybe it will print out the whole object as ingredients
// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

console.log(`${recipe.title} serves ${recipe.serves}
ingredients:`);
for (const item of recipe.ingredients) {
  console.log(` ${item}`);
}
