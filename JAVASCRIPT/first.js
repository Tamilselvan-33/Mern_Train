// var a = 1;
// let b = 2;
// const c = 3;
// console.log(a , b , c);

// let user = "admin"
// let pass = "123"

// if(user == "admin" && pass == "123"){
//     console.log("Login success");
// }
// else {
//     console.log("Login Failed");
// }


// // for(let i = 0 ; i < 100 ; i++){
// //     if(i % 2){
// //         console.log("Odd");
// //     }
// //     else {
// //         console.log("Even")
// //     }
// // }


// function employee(name , company , clg = "SECE"){
//     console.log("Name of the employee " , name , " , Company name : " , company , " , Studies in : " , clg);
// }
// employee("saran" , "Google");
// employee("Tamil" , "Amazon");


// let data1 = function(){
//     return "Hello from unknown";
// }

// console.log(data1());

// let mult = (a , b) => {
//     return a * b;
// }
// console.log(mult(10 , 20));
// // call back function
// // if function passing another fuction as an argument then it is called call back function
// // examples
// function sece(callback){
//     console.log("Welcom to SECE");
//     callback();
// }
// function student(){
//     console.log("Student is the best");
// }

// sece(student);

// // now with whatsapp
// // Notification

                       
// function whatsapp(callback){
//     console.log("You have a new message");
//     callback();
// }

// function notification(){
//     console.log("Chat with your friends");
// }


// whatsapp(notification);

// // promise
// let fetch = new Promise((resolve , reject) => {
//     let a = 1;
//     if(a == 1){
//         resolve("fetched api data");
//     }
//     else{
//         reject("failed to fetch api data");
//     }
// });

// console.log(fetch);

// fetch.then((data) => console.log(data));


// // promise with delivery

// let delivery = new Promise((resolve , reject) => {
//     let a = true;
//     if(a){
//         resolve("Delivery success");
//     }
//     else{
//         setTimeout(() => {
//             reject("Delivery failed");
//         } , 2000);
//     }
// });

// // promise

// console.log(delivery);
// // official way to unpack the promise
// delivery.then((data) => console.log(data));







// objects
let emps = [
    {   name: "Saran",
        empid: 696, 
        salary: -1000,
        skills : ["Python" , "JavaScript" , "C++" , "Java" ]
    },
    {   name: "Tamil",
        empid: 234,
        salary: 9999999,
        companies : {
            c1 : "Google",
            c2 : "Amazon",
            c3 : "Microsoft"
        }
    },
    {   name: "Nishanth",
        empid: 456,
        salary: 0 
    }
]

console.log(emps);

// // using dot notation
// console.log(emp.name);
// console.log(emp.empid);
// console.log(emp.salary);

// // using bracket
// console.log(emp["name"]);
// console.log(emp["empid"]);
// console.log(emp["salary"]);


// wether saran knows java or not

if(emps[0].skills.includes("Java")){
    console.log("Saran knows Java");
}
else console.log("Saran doesn't know Java");


// accessing nested objects
console.log(emps[1].companies.c1);

// converting object to string

let stringify_data = JSON.stringify(emps);
console.log(stringify_data);

// reverse process string to object
let parse_data = JSON.parse(stringify_data);
console.log(parse_data);


let emp = {
    name: "Saran",
    empid: 696,
    salary: 1000,
    skills : ["Python" , "JavaScript" , "C++" , "Java" ],
    companies : {
        c1 : "Google",
        c2 : "Amazon",
        c3 : "Microsoft",
        salary : {
            base: 1000,
            bonus: 500
        }
    }
}

// copy emp 

// let copied_data_of_emp = emp;

// this doesn't work you neede to use shallow copy

let copied_data_of_emp = {...emp};

// now only it can update indipendently without affecting the original object


console.log("Shallow copy of emp object");


// update emp data sarary to 10000 and add React to skills array
copied_data_of_emp.salary = 10000;
copied_data_of_emp.skills.push("React");
console.log(emp);
console.log(copied_data_of_emp);

console.log("Shallow copy failed for nested objects");
console.log("both emp and copied_data_of_emp are affected by the change in nested object companies");

// update companies c1 to "Meta" in copied_data_of_emp
copied_data_of_emp.companies.c1 = "Meta";
console.log(emp);
console.log(copied_data_of_emp);




// here shallow failed for nested objects 

// use deep copy to solve this problem

console.log("Deep copy of emp object");
console.log("Deep copy work for even nested objects");

let deep_copied_data_of_emp = JSON.parse(JSON.stringify(emp));
deep_copied_data_of_emp.companies.c1 = "Saran's Company";
console.log(emp);  
console.log(deep_copied_data_of_emp);

// just stringfy it and then unpack it


// lets try upaating the nested nested object

console.log("Changes made : Updating the base salary of emp object to 2000 in deep_copied_data_of_emp");   
 
deep_copied_data_of_emp.companies.salary.base = 2000;
console.log(emp);
console.log(deep_copied_data_of_emp);
