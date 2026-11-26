
// 9. 📱 Mobile Store Inventory

let mobiles = [
    "iPhone 15",
    "Samsung Galaxy S24",
    "Xiaomi Redmi Note 13",
    "Oppo Reno 11",
    "Infinix Zero 30"
];

// New mobile add karna
mobiles.push(prompt('Enter new mobile name'));

// First mobile remove karna
let romve = mobiles.splice(0, 1);

// HTML elements select karna
let mobileList = document.getElementById("mobileList");
let total = document.getElementById("total");
let outStock = document.getElementById("outStock");

// Loop se mobiles display karna
for (let mob = 0; mob < mobiles.length; mob++) {

    mobileList.innerHTML += `
        <li class="list-group-item bg-secondary text-light">
            Serial No ${mob + 1} : ${mobiles[mob]}
        </li>
    `;
}

// Total length display karna
total.innerHTML = `Total Available Mobiles: ${mobiles.length}`;

// Removed mobile display karna
outStock.innerHTML = `Out of Stock Mobile: ${romve}`;
