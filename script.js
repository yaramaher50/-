"use strict";
// let firstName="gammal";
// let secondName="tech";
// let thirdName="hello to my company";
// // let result=firstName+" "+secondName+"\n"+thirdName;
// let result=`${firstName} ${secondName}
// ${thirdName}`
// console.log(result);
// let num1=10;
// let num2=20;
// let text="yara";
// console.log(num1+num2+" "+text);
// console.log(`${num1 + num2} ${text}`);
// let finsh=[];
// finsh.push(1);
// finsh.push(2);
// console.log(finsh[0]);
// console.log(finsh[1]);

// let total=50;
// if (total>=50){
//     console.log("great");
// }
// else{
//     console.log("try again :( ")
// }
// // let teen=prompt("please enter your age :")
// // if(teen>=18){
// //     console.log("accept");
// // }
// // else{
// //     console.log("fail")
// // }
// // let number1=Number(prompt("please enter first num"));
// // let letter=prompt("please enter opperation");
// // let number2=Number(prompt("please enter secound num"));
// // if(letter=== "+"){
// //    console.log(number1+number2)
// // }
// // else if(letter=="-"){
// //      console.log(number1-number2)
// // }
// // else if(letter=="*"){
// //      console.log(number1*number2)
// // }

// // else{
// //     console.log(number1/number2)
// // }
// let x=10;
// if(x===10){
//     console.log("Baby")
// }

// let companyName='Gammal Tech';
// const math='70';
// var science='80';
// name='test';
// console.log(companyName,math+science,name);

// let companyName='Gammal Tech';
// const MATH_SUBJECT=70;
// var science='80';
// science=80;
// firstName='test';
// console.log(companyName,MATH_SUBJECT+science,name)

//kareem
// let science=Number(prompt("enter your tegree in science"));
// let math=Number(prompt("enter your tegree in math"));
// let frensh=Number(prompt("enter your tegree in frensh"));
// let arabic=Number(prompt("enter your tegree in arabic"));
// let english=Number(prompt("enter your tegree in english"));

// let result=science+math+arabic+frensh+english;
//  if(result<=100){
//     console.log('fail')
//  }
//  else if(result<=200){
//     console.log('Good');
//  }
//  else{
//     console.log('Excellent');
//  }
// console.log('----------------------------');
// result=result<=100?'fail':result<=200?'Good':'Excellent';
// console.log(result

// )
// console.log('----------------------------');

// let grade = "Excellent";

// switch (grade) {
//   case "Excellent":
//     console.log("you succssed");
//     break;
//   case "Good":
//     console.log("you Good");
//     break;
//   default:
//     console.log("try again");
// }
// // let calcAge=function(year){
// //    console.log(2025-year);
// // }
// calcAge(2008);
// function allow(year) {
//   let age = calcAge(year);
//   if (age >= 18) {
//     console.log("can enter site: ");
//     return true;
//   } else {
//     console.log("can not enter site: ");
//     return false;
//   }
// }
// let calcAge = function (year) {
//   console.log(2025 - year);
// };
// calcAge(2001);
// function hello(cal) {
//   console.log("hello " + cal);
// }
// hello("yara");

// let kareem = (koky) => console.log(koky + "koky");
// kareem("my husband is ");

// let numbers = [2007, 2006, 1977, 2008, 2002];
// numbers.pop();
// numbers.push(2001);
// numbers.sort().reverse();
// let calcatour = function (year) {
//   const years = 2025 - year;
//   console.log(years);
//   return years;
// };

// let calcYear = function (year) {
//   let age = calcatour(year);
//   if (age >= 18) {
//     return true;
//   } else {
//     return false;
//   }
// };

// function calcage(year) {
//   let iscalcage = calcYear(year);
//   if (iscalcage) {
//     console.log("you can allow drive car");
//   } else {
//     console.log("try again next year");
//   }
// }

// for (let i = 0; i < 5; i++) {
//   calcage(numbers[i]);
// }

// let personObject = {
//   firstName: "yara",
//   secondName: "maher",
//   gradeOfSchool: 11,
//   age: 16,
//   nameOfPerson: ["yara", "maher", "ahmed"],
//  };
// console.log(personObject.length);
// for (let m = 0; m < personObject.length; m++) {
//   console.log(personObject[m]);
// }

// let childElement = document.getElementById("child");
// console.log(childElement);
// childElement.innerHTML = "Hello to my campany";
// childElement.setAttribute("style", "color:blue;");

// let element = document.createElement("div");
// element.innerHTML = "Hi Koky";
// element.setAttribute("style", "color:red;font-size:30px; font-weight:bolder");
// element.setAttribute("class", "koky");
// console.log(element);
// document.body.append(element);
// تبويب الفرق
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".tabpanel");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.setAttribute("aria-selected", "false"));
    panels.forEach((p) => p.classList.remove("active"));
    tab.setAttribute("aria-selected", "true");
    document.querySelector(tab.dataset.target).classList.add("active");
  });
});

// مشاركة/طباعة
document
  .getElementById("printBtn")
  .addEventListener("click", () => window.print());
document.getElementById("shareBtn").addEventListener("click", async () => {
  try {
    await navigator.share({
      title: document.title,
      text: "موقع تعليمي عن الكسوف والخسوف",
      url: location.href,
    });
  } catch (e) {
    alert("يمكنك نسخ الرابط يدويًا: " + location.href);
  }
});

// محاكاة SVG
const svg = document.getElementById("eclipseSVG");
const bgBody = document.getElementById("bgBody");
const occulter = document.getElementById("occulter");
const moonDisk = document.getElementById("moonDisk");
const offset = document.getElementById("offset");
const size = document.getElementById("size");
const modes = document.querySelectorAll('input[name="mode"]');

function render() {
  const cx = 160 + Number(offset.value);
  const r = Number(size.value);
  occulter.setAttribute("cx", cx);
  occulter.setAttribute("r", r);
  if (currentMode() === "solar") {
    bgBody.setAttribute("fill", "url(#sunGrad)");
    moonDisk.setAttribute("opacity", "0");
    occulter.setAttribute("fill", "url(#shadowGrad)"); // القمر كجسم عابر مظلّم
  } else {
    bgBody.setAttribute("fill", "url(#moonGrad)"); // القمر المرصود
    moonDisk.setAttribute("opacity", "1");
    // في الخسوف: نظهر ظل الأرض كجسم عابر غامق فوق قرص القمر
    occulter.setAttribute("fill", "url(#shadowGrad)");
  }
}
function currentMode() {
  return [...modes].find((m) => m.checked).value;
}
offset.addEventListener("input", render);
size.addEventListener("input", render);
modes.forEach((m) => m.addEventListener("change", render));
render();
