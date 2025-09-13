// 1. 다음의 코드를 es6 문법을 이용하여 재작성 하시오

// let name="noona's fruit store"
// let fruits = ["banana","apple","mango"]
// let address="Seoul"

// let store = {    name:name,    fruits:fruits,    address:address
// }
// console.log(store)
let name = "noona's fruit store";
let fruits = ["banana", "apple", "mango"];
let address = "Seoul";

let store = { name, fruits, address };
console.log(store);

// 2. es6 문법을 이용하여 다음과 같이 출력하시오
// 1번 문제의 store 변수를 사용하여 다음과 같이출력해주세요
// 제 가게 이름은 noona's fruit store 입니다. 위치는 Seoul 에 있습니다

console.log(`제 가게 이름은 ${name} 입니다. 위치는 ${address} 에 있습니다.`);

// 3. 다음 코드를 Destructoring을 이용하여 해결하시오

// function calculate(obj){    // 함수 안을 바꾸시오
//     return obj.a+obj.b+obj.c
// }

// calculate({a:1,b:2,c:3})

//Destructuring
// let person = {
//     name:"noona",
//     age:17,
//     cute:true
// }
// let {name, age, cute} =  person
/* let name = person.name   let age = person.age   let cute = person.cute   와 같다 */

// let array = [1,2,3]
// let [a,b,c] = array
/* let a = array[0]   let b = array[1]   let c = array[2]   와 같다 */

function calculate(obj) {
  // 함수 안을 바꾸시오
  let { a, b, c } = obj;
  return a + b + c;
}

console.log(calculate({ a: 1, b: 2, c: 3 }));

// 4. 다음 문제에 정답이 true가 나오게 하시오(전역변수 참조 불가, obj 매개변수만 사용해야함)

// let name="noona store"
// let fruits = ["banana","apple","mango"]
// let address={
//     country:"Korea",
//     city:"Seoul"
// }

// function findStore(obj){
//     return name==="noona store" && city === "Seoul"
// }
// console.log(findStore({name,fruits,address}))

//함수 내부에서 전역 변수 이름을 직접 쓰는 건 금지
let name2 = "noona store";
let fruits2 = ["banana", "apple", "mango"];
let address2 = {
  country: "Korea",
  city: "Seoul",
};

function findStore(obj) {
  let { name, address } = obj;
  let city = address.city;
  return name === "noona store" && city === "Seoul";
}
console.log(findStore({ name: name2, fruits: fruits2, address: address2 }));

// 5. 다음과같이 프린트되게 코드를 바꾸시오
// function getNumber(){
//     let array = [1,2,3,4,5,6]    // 여기서부터 바꾸시오
//     return {first,third,forth}
// }
// console.log(getNumber()) //  결과값 { first: 1, third: 3, forth: 4 }

function getNumber() {
  let array = [1, 2, 3, 4, 5, 6]; // 여기서부터 바꾸시오
  return `{first : ${array[0]}, third : ${array[2]}, forth : ${array[3]}}`;
}
console.log(getNumber()); //  결과값 { first: 1, third: 3, forth: 4 }

// 6. 다음의 결과가 true가 되게 하시오
// function getCalendar(first, ...rest) {
//   return (
//     first === "January" &&
//     rest[0] === "Febuary" &&
//     rest[1] === "March" &&
//     rest[2] === undefined
//   );
// }
// console.log(getCalendar()); // 여기를 바꾸시오

function getCalendar(first, ...rest) {
  return (
    first === "January" &&
    rest[0] === "Febuary" &&
    rest[1] === "March" &&
    rest[2] === undefined
  );
}
console.log(getCalendar("January", "Febuary", "March")); // 여기를 바꾸시오

// 7. 두 어레이들중 최소값을 찾는 함수를 완성하시오
// function getMinimum(){
//     let a= [45,23,78]
//     let b = [54,11,9]
//     return Math.min() // 여기를 바꾸시오
// }
// console.log(getMinimum())

function getMinimum() {
  let a = [45, 23, 78];
  let b = [54, 11, 9];
  return Math.min(...a, ...b); // 여기를 바꾸시오
}
console.log(getMinimum());

// 8. 다음의 함수를 화살표 함수로 바꾸시오

// function sumNumber() {
//   // 여기서부터 바꾸시오
//   const sum = function (a, b) {
//     return a + b;
//   };
//   return sum(40, 10);
// }

function sumNumber() {
  // 여기서부터 바꾸시오
  const sum = (a, b) => a + b;
  return sum(40, 10);
}

console.log(sumNumber());

// 9. 다음함수를 화살표 함수로 바꾸시오
// function sumNumber() {
//   //여기 아래부분 함수 정의를 바꾸시오
//   return addNumber(1)(2)(3);
//   function addNumber(a) {
//     return function (b) {
//       return function (c) {
//         return a + b + c;
//       };
//     };
//   }
// }
//  console.log(sumNumber());

function sumNumber2() {
  addNumber = (a) => /*리턴 function()b*/ (b) => (c) => a + b + c;
  return addNumber(1)(2)(3);
  //여기 아래부분 함수 정의를 바꾸시오
  //addNumber = (a) => /*리턴 function()b*/ (b) => (c) => a+b+c 화살표는 호이스팅 x 위로 올려주자
}
console.log(sumNumber2());
