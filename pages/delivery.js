
// 📦 Delivery Charges System

let ordAm = Number(prompt('Enter your amount here'));

let order = document.getElementById("order");
let delchar = document.getElementById("delchar");
let final = document.getElementById("final");

let delivery = 0;

if (isNaN(ordAm)) {

   alert('Kindly enter exact number here');

} else {

   if (ordAm >= 100) {

      alert('You got free delivery');
      delivery += 0;

   } else if (ordAm >= 50) {

      alert('Delivery = $5');
      delivery += 5;

   } else {

      alert('Delivery = $10');
      delivery += 10;
   }

   let calculate = ordAm + delivery;

   order.innerHTML = ` $${ordAm}`;
   delchar.innerHTML = ` $${delivery}`;
   final.innerHTML = ` $${calculate}`;

}
