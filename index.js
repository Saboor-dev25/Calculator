
var input_value1 = document.getElementById('nums')
var input_value2 = document.getElementById('nums2')

let add_opt = document.getElementById('add_btn')

let sub_opt = document.getElementById('sub_btn')

let multi_opt = document.getElementById('multi_btn')

let div_opt = document.getElementById('div_btn')

let equal_opt = document.getElementById('equal_btn')

let clear_opt = document.getElementById('clear_btn')

console.log(input_value1)
console.log(input_value2)
console.log(add_opt)
console.log(equal_opt)
console.log(div_opt)
console.log(multi_opt)
console.log(clear_opt)
console.log(sub_opt)


let num1 = Number(input_value1)
let num2 = Number(input_value2)

console.log(num1,num2)


let add = (num1, num2) => {
  let  sum = num1 + num2;
  return sum;
};

// let subtract = (num1, num2) => {
//     let diff = num1 - num2
//     return diff
// }


// let multiply = (num1, num2) => {
//     let diff = num1 - num2
//     return diff
// }

// let divide = (num1, num2) => {
//     let division = num1 - num2
//     return division
// }


// add_opt.addEventListener('click', add(num1,num2))

// equal_opt.addEventListener('click',function(){
//     alert (sum)
// })



