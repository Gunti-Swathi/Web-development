// console.log("Swathi")
// let a=2;
// let b=3;
// //  Without Template literal
// console.log("Total price is",(a+b), "rupees");
// //  With Template literal i.e --backticks(``);
// console.log(`Total price is ${a+b} rupees`);

// alert("Somenthing went wrong");

// console.error("not valid");
// console.warn("ignore it");

// let firstName=prompt("Enter First Name");
// let lastName=prompt("Enter Last Name");
// // console.log(firstName, lastName);
// let msg=`WELCOME ${firstName + lastName} !`;
// alert(msg);

// let name=prompt("Enter Name");
// let age =prompt("Enter Age");
// // console.log(firstName, lastName);
// let msg=`${name} is ${age} years old`;
// alert(msg);

// ------------------------------------------------------------------------------------------------------------------


// Switch case
// let num =3;
// switch(num){
//     case 1:
//         console.log("January, Febrauary, March");
//         break;
//     case 2:
//         console.log("April, May, June");
//         break;
//     case 3:
//         console.log("July,August,September");
//         break;
//     case 4:
//         console.log("October,November,December");
//         break;
//     deafult:
//         console.log("Invalid");
// }

// ------------------------------------------------------------------------------------------------------------------


// let msg="   Hello   ";
// msg.trim();
// console.log(msg);

// let password= prompt("set your password");
// console.log(password.trim());

//  print tbale of your choice
// let n= prompt("Enter the table you want");
// n=parseInt(n);
// for(let i=n;i<=n*10;i=i+n){
//     console.log(i);

// }

// ------------------------------------------------------------------------------------------------------------------


// Guess movie name;
// let movie="avatar";
// let guess=prompt("enter your guessed movie name");
// guess=guess.toLowerCase();

// while(guess!=movie && guess!="quit"){
    
//     guess=prompt(" wrong guess please guess  again");
//     guess=guess.toLowerCase();

    
// }
// if(guess==movie){
//     console.log("congrats you guessed")
// }

// ------------------------------------------------------------------------------------------------------------------

// TO do app
// let todo=[];
// let action=prompt("Enter the required action");
// while(action!="quit"){
//     if(action=="list"){
//         console.log("Items in the TO Do list are");
        
//         for(let i=0;i<todo.length;i++){
//             console.log(i,todo[i]);

//         }
//     }
//     else if(action=="add"){
//         let task=prompt("Enter the task that need to be added");
//         todo.push(task);
//         console.log("task added");


//     }
//     else if(action=="delete"){
//         let index=prompt("Enter the index that need to be removed");
//         todo.splice(index,1);
//         console.log("task deleted");




//     }
//     else{
//         console.log("wrong request")
//     }

//     action=prompt("Enter the required action");

// }
// console.log("Quitting app")

// ------------------------------------------------------------------------------------------------------------------


// remove all ocuurence of element in array
// let arr=[1,2,3,4,5,6,2,3];
// let num=2;
// for(let i=0;i<arr.length;i++){
//     if(arr[i]==num){
//         arr.splice(i,1);
//     }
// }
// ------------------------------------------------------------------------------------------------------------------

// No .of digits in a number;
// let num1=287124;
// let c=0;
// while(num1>0){
//     c++;
//     num1=Math.floor(num1/10);
    
// }
// console.log(c);

// ------------------------------------------------------------------------------------------------------------------

// sum of the digits;

// let num2=287152;
// let c1=0;
// while(num2>0){
//     c1+=num2%10;
//     num2=Math.floor(num2/10);
// }
// console.log(c1);
    // --------------------------------------------------------------------------------------------------


// Fcatorial of a number

// let num =7;
// let res=1;
// for(let i=1;i<=7;i++){
//     res=res*i;

// }
// console.log(res);
    // --------------------------------------------------------------------------------------------------

// largest num in positive array

// let arr=[1,2,6,3,7,9,2];
// let largest=0;
// for(let i=0;i<arr.length;i++){
//     if(arr[i]>largest){
//         largest=arr[i];
//     }
// }
// console.log(largest);
    // --------------------------------------------------------------------------------------------------


// object lietral

// const Student={
//     name:"Swathi",
//     age:23,
//     hobbies:["eating","sleeping"]
// };

// const post ={
//     username:"@swathigunti",
//     contenet:"My first project",
//     likes:1000,
//     reposts:5,
//     tags:["@apnacollege","@media"]
// }
// console.log(post["likes"]);
// console.log(post.tags[0]);

// const post1={
//     1:"a",
//     2:"b",
//     null:"c",
//     true:"d",
//     undefined:"e"};
    //  no need to keep in quotes
    // console.log(post1[1]);
    // console.log(post1[true]);
    // console.log(post1[null]);
    // console.log(post1[undefined]);

    // // .operator
    // // the bellow throws error as . ooperator not converts num to string
    // // console.log(post1.1);
    // console.log(post1.null);
    // console.log(post1.true);
    // console.log(post1.undefined);
    // post1.null="f";
    // post1.big="small";
    // post1.undefined=["s","g"];
    // delete post1[1];
    // console.log(post1);

    // --------------------------------------------------------------------------------------------------

    // object of objects
    // const info={
    //     swathi:{
    //         grade:"O",
    //         city:"Florida"
    //     },
    //     rohan:{
    //         grade:"F",
    //         city:"Miami"
    //     }
    // };
    // console.log(info);
    // console.log(info.swathi);

    // console.log(info.swathi.grade="A");
    // console.log(info.swathi);

    // --------------------------------------------------------------------------------------------------

    // Array of objects

    // const info=[
    //     {   name:"swathi",
    //         grade:"O",
    //         city:"Florida"
    //     },
    //     {   name:"rohan",

    //         grade:"F",
    //         city:"Miami"
    //     }
    // ];
    // console.log(info);
    // console.log(info[0]);

    // console.log(info[0].grade="A");
    // console.log(info[0]);
    // --------------------------------------------------------------------------------------------------

// Random numbers with in range[1,10];
// let max=5;
// console.log(Math.floor(Math.random()*max)+1);
    // --------------------------------------------------------------------------------------------------

// Guesing game

// const max=prompt("Enter max number");
// const target=Math.floor(Math.random()*max)+1;
// let input=prompt("Enter your guess");

// while(true){
//     if(input=="quit"){
//         console.log("Quitting Game");
//         break;

//     }
//     if(input==target){
//         console.log("Hurray your guess is corect, random number was" ,target);
//         break;
//     }
//     else if(input<target){
//         input=prompt("hint: your guess is smaller than target");


        
//     }
//     else{
//         input=prompt("hint: your guess is larger than target");
//     }

// }

    // --------------------------------------------------------------------------------------------------

// Random number in dice
// console.log(Math.floor(Math.random()*6)+1);
    // --------------------------------------------------------------------------------------------------


// const obj={
//     name:"suv",
//     model:"automatic",
//     color:"black"
// };
// console.log(obj.name);
    // --------------------------------------------------------------------------------------------------


// const person={
//     name:"swathi",
//     age:23,
//     city:"Hyd"
// };
// person.city="NewYork"
// person.country="United States"
// console.log(person);
    // --------------------------------------------------------------------------------------------------
    // Function
    // function hello(){
    //     console.log("Hello");
    // }
    // hello();
    // Function with arguments
    // function print(name,age){
    //     console.log(`${name}'s age is ${age}`);
    // }
    // print("swathi",15);
    // // is still valid making other  input undefined
    // print("rohan");
    // // order matters
    // print(18);
    // --------------------------------------------------------------------------------------------------
// function to return sum of 1 to n
// function sum(number){
//     let c=0;
//     for(let i=1;i<=number;i++){
//         c+=i;

//     }
//     return c;
// }
// console.log(sum(5));

    // --------------------------------------------------------------------------------------------------

    // let sum=function(a,b){
    //     return a+b;
    // }
    // let hello=function(){
    //     console.log("Hello world")
    // }
    // hello=function(){
    //     console.log("Java programming")
    // }
    // --------------------------------------------------------------------------------------------------
// HIGHER ORDER FUNCTIONs

// let greet=function(){
//     console.log("hello");
// }
// function greetcount(func,c){
//     for(let i=1;i<=c;i++){
//         func();
//     }
// }
// greetcount(greet,5);

// HIGHER ORDER FUNCTIONs
// function evenOrOdd(request){
//     if(request=="odd"){
//         return function(n){
//             console.log(!(n%2==0))
//         }
//     }
//     else if(request=="even"){
//         return function(n){
//             console.log((n%2==0))
//         }
//     }
//     else{
//         console.log("Invalid input")
//     }
// }
// let func=evenOrOdd("even");
// console.log(func(3));
// console.log(func(8));

// Methods

// const calc={
//     num:55,
//     add:function(a,b){
//         return a+b;
//     },
//     sub:function(a,b){
//         return a-b;
//     }
// };
// console.log(calc.num);
// console.log(calc.add(2,4));
// console.log(calc.sub(8,4));
// const calci={
    
//     add(a,b){
//         return a+b;
//     },
//     sub(a,b){
//         return a-b;
//     }
// };
// console.log(calci.add(2,4));
// console.log(calci.sub(8,4));

// js prohram to find larger than num

// let num=4;
// let arr=[5,1,3,4,6,8,8,10];
// for(let i=0;i<arr.length;i++){
//     if(arr[i]>num){
//         console.log(arr[i]);
//     }
// }

// unique characters in String

// let string="abcdabcdefgggh"
// let ans="";
// let i=0;
// while(i<string.length){
//     if(ans.indexOf(string[i])==-1){
//         ans+=string[i]
//     }
//     i++;
// }
// console.log(ans);

// largest size of array lement

// let country=["Australia","Germany","UnitedStatesofAmerica"];
// let x=0;
// let res=0;
// for(let i=0;i<country.length;i++){
//     if(Math.max(x,country[i].length)==country[i].length){
//         res=i;

//     }
// }
// console.log(country[res]);

// vowels in a string
// let str="aeiou"
// let string="swathi gunti"
// let c=0;
// for(let i=0;i<string.length;i++){
//     if(str.indexOf(string[i])!=-1){
//         c++;
//     }

// }
// console.log(c);

// Random numbers

// let start = 100;
// let end = 200;

// function generateRandom(start, end) {
//     let diff = end - start;
//     return Math.floor(Math.random() * diff) + start;
// }

// let randomNumber = generateRandom(start, end);
// console.log(randomNumber);

// this function
// const pers={
//     eng:45,
//     name:"swathi",
//     math:65,
//     phy:45,
//     getAvg(){
//         let avg = (this.eng+this.math+this.phy)/3;
//         console.log(`${this.name} got ${avg}marks`);
//     }
// }

// try catch block
// console.log("hello");
// console.log("hello");
// try{
//     console.log(a);
// }catch(e){
//     console.log("error found");
//     console.log(e);
// }
// console.log("hello");
// console.log("hello");

// arrow functions

// const sum=(a,b)=>{
//     // console.log(a+b);
//     return a+b;
// }
// implicit return
// const mul=(a,b)=>(a*b);

// Timeout function
// console.log("Hi");
// setTimeout(()=>{console.log("Apna College");},4000);
// console.log("Welcome To");

// Interval function
// console.log("Hi");
// let id=setInterval(()=>{console.log("Apna College");},2000);
// console.log("Welcome To");
// To stop execution
//// clearInterval(id);  

// this in arrow vs normal function

// const student={
//     name:"swathi",
//     marks:90,
//     getName:function(){
//         console.log(this);
//         return this.name;

//     },
//     getMarks:()=>{
//         console.log(this);
//         return this.marks;

//     },
//     getInfo: function(){
//         setTimeout(()=>{
//             console.log(this);
//         },2000);
//     },
//     getInfo1: function(){
//         setTimeout(function(){
//             console.log(this);
//         },2000);
//     }
// }

// question 1 arrow function that returns square of a number

// const squ=n=>(
//     n*n
// );
// qyestion print hellow world 5 times using arrow function at interval of 2 s;

// let id=setInterval(()=>{
//     console.log("Hello World");},2000);
// setTimeout(()=>{
//     clearInterval(id);
//     console.log("clear interval ran");
// },10000);

// array avg
// const arravg=(arr)=>{
//     let sum=0;
//     for(let i=0;i<arr.length;i++){
//         sum+=arr[i];

//     }
//     return sum/arr.length;

// }
// let arr=[1,2,3,4,5];
// console.log(arravg(arr));

// arrow even or not
// const isEven=(n)=>{
//     if(n%2==0){
//         return true;
//     }
//     return false;
// }
// console.log(isEven(8));
// console.log(isEven(5));

// For each
// let arr=[{name:"swathi",marks:94},{name:"Rohan",marks:95}];
// function print(arr){
//     console.log(arr.marks);
// }
// arr.forEach(print);
// ex-2
// let arr=[1,2,3,4];
// function print(el){
//     console.log(el*2);
// }
// arr.forEach(print);

// Map function
// let arr=[1,2,3,4];
// let double=arr.map((el)=>{
//     return el*2;
// })
// ex-2
// let arr=[{name:"swathi",marks:94},{name:"Rohan",marks:95}];
// let gpa=arr.map((el)=>{
//     return el.marks/10;
// })
// filter
// let num=[1,2,34,5,6];
// let even = num.filter((el)=>{
//     return el%2==0;
// });
    // Every
    // console.log([1,2,3,4].every((el)=>el%2==0));
    // console.log([2,4].every((el)=>el%2==0));
    // // some
    // console.log([1,2,3,4].some((el)=>el%2==0));
    // console.log([1,3].some((el)=>el%2==0));
// reduce
// console.log([1,2,3,4,5].reduce((res,el)=>res+el));
// max num using arr
// let arr=[1,3,6,2,8]

// let max=arr.reduce((ans,el)=>{
//     if(ans<el){
//         return el;
//     }
//     else{
//         return ans;
//     }

// });
// console.log(max);

// PQ-1
// console.log([10,50,30].every((el)=>el%10==0));
// PQ-2 min in array
// let arr=[8,3,6,2,1]

// let min=arr.reduce((ans,el)=>{
//     if(ans<el){
//         return ans;
//     }
//     else{
//         return el;
//     }

// });
// console.log(min);
// Default
// function sum(a,b=5){
//     return a+b;
// }
// console.log(sum(2));
// console.log(sum(3,4));

// // Spread
// let arr=[1,2,3,4,5];
// // console.log(Math.min(...arr));
// let newarr=[...arr];
// newarr.push(8);
// let newarr2=[...arr];
// newarr2.push(15);
// console.log(...newarr,...newarr2);
// let data={
//     username:"abc",
//     Password:123,
// };
// let newdata={...data,user:"swathi"};
// console.log(newdata);

// REST
// function sum(...args){
//     return args.reduce((sum,el)=>sum+el);
// }
// function min(a,b,c,d){
//     console.log(arguments);
//     console.log(arguments.length);
// }
// console.log(min(1,2,3,4));
// console.log(min(1,2));

// Deconstruction
// let arr=["a","b","c","d","e"];
// [first,second, ...third]=arr;
// console.log(first);
// console.log(third);

// const student={
//     name:"swathi",
//     age:17,
//     standard:8,
// };

// let {age:years,standard}=student;
// // console.log(age);
// console.log(years);

// console.log(standard);

// const student={
//     name:"swathi",
//     age:15,
//     marks:99,
//     city:"pune"
// }
// // let {name,age}=student;
// // console.log(username);
// // let{name:username,age}=student;
// // console.log(username);
// // console.log(name);
// let{name:username,age,city="hyderbad"}=student;
// console.log(username);
// console.log(city);


// PQ-1
// let arr=[4,7,8,20];
// let square=arr.map((el)=> el*el);
// console.log(square);
// let sum=square.reduce((sum,el)=>sum+el);
// console.log(sum);
// let average=sum/arr.length;
// console.log(average);

// pQ2
// let arr=[1,2,3,4,5];
// let newarr=arr.map((el)=>el+5);
// console.log(newarr);

// let arr=["apple","mango"];
// let newarr=arr.map((el)=>el.toUpperCase());
// console.log(newarr);

// const calc=((arr,...args)=>[
//     ...arr,...args.map((el)=>el*2)
// ]);
// console.log(calc([1,2,3],4,5));
const firstobj={
    name:"abc",
    age:15
};
const secondobj={
    names:"def",
    ages:16
};

const mergeobj=(firstobj,secondobj)=>({...firstobj,...secondobj});
console.log(mergeobj(firstobj,secondobj));
    
















    



    







