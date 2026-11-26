
// 10. 🏢 Employee Salary Calculator

let empName = prompt("Enter your full name");

let salary = Number(prompt('Enter your basic salary'));

let bonus = 0;

// HTML elements select karna
let emp = document.getElementById("empName");
let sal = document.getElementById("salary");
let bon = document.getElementById("bonus");
let finalSal = document.getElementById("final");

if (isNaN(salary)) {

    alert('Enter salary in digits');

} else {

    if (salary >= 50000) {

        bonus += salary * 0.20;
        alert('20 percent has increased');

    } else if (salary >= 30000) {

        bonus += salary * 0.10;
        alert('10 percent has increased');

    } else {

        bonus += salary * 0.05;
        alert('5 percent has increased');

    }

    let final = salary + bonus;

    // HTML par salary details display karna
    emp.innerHTML = empName;
    sal.innerHTML = salary;
    bon.innerHTML = bonus;
    finalSal.innerHTML = final;

}
