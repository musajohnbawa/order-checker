const prompt = require("prompt-sync")();

const menuItems = [
    {name: `Biscuit`, price: 500 },
    {name: `youghurt`, price: 1200},
    {name: `Fanta`, price: 600}
];

for (let i = 0; i < menuItems.length; i++) {
let quantity = prompt(`How many ${menuItems[i].name} do you want? `)
let totalCost = quantity * menuItems[i].price;
console.log(`Total cost for ${quantity} ${menuItems[i].name}(s): \u20a6${totalCost}`);
}