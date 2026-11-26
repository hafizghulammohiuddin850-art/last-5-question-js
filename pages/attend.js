//8. 🏫 School Attendance System
let students = [
    "Ali",
    "Ahmed",
    "Bilal",
    "Fatima",
    "Hassan",
    "Ayesha",
    "Usman",
    "Zainab",
    "Hamza",
    "Sara"
];

let student = document.getElementById("student")
let total = document.getElementById("total")

let ind=0;
for ( let val of students){
    ind++;
    student.innerHTML += `        <li class="list-group-item bg-secondary text-light d-flex justify-content-between">

            <span>Serial No: ${ind}</span>

            <strong>${val}</strong>

        </li>
`
}
total.innerHTML=` Total students = ${ind}`




// // for ( let count = 0 ; count < students.length ; count++){
  
// //    console.log(` ser no = ${count+1} ${students[count]}`);  

// // }
// // console.log(students[2]);
