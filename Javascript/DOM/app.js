// document.all[8].innerText="Iron Man";
// console.dir(document.getElementById("mainImg"));
// document.getElementById("mainImg").src="assets/creation_1.png";
// let collect=document.getElementsByClassName("oldImg");
// for(let i=0;i<collect.length;i++){
//     collect[i].src="assets/spiderman_img.png";
//     console.log(`Image changed for ${i}`)
// }
// document.getElementsByTagName("p")[1].innerText="abc";
// console.dir(document.querySelector("p"));
// console.dir(document.querySelector("div a"));
// console.dir(document.querySelector(".oldImg"));
// console.dir(document.querySelectorAll("p"));
// let para=document.querySelector("p");
// console.dir(para);
// para.innerText="Hi i am peter"
// para.innerText="<b>Hi i am peter</b>"
// para.innerHTML="<b>Hi i am peter</b>"
// para.innerHTML=`<b>${para.innerText}</b>`
// let img = document.querySelector("img");
// console.log(img.getAttribute("id"));
// img.setAttribute("id","superimg");
// console.log(img.getAttribute("id"));
// let heading = document.querySelector("h1");
// heading.classList.add("green");
// heading.classList.remove("green");
// console.log(heading.classList.contains("green"));
// heading.classList.toggle("green");
// heading.classList.toggle("green");
// heading.classList.add("underline");
// console.log(heading.classList);

// navigation
// let h4=document.querySelector("h4");
// // console.log(h4.parentElement);
// let box= document.querySelector(".box");
// console.log(box.children)
// console.log(box.childElementCount);
// console.log(h4.nextElementSibling);
// let ul=document.querySelector("ul");
// console.log(ul.previousElementSibling);
// ul.previousElementSibling.style.color="yellow";

// Add element

// let para=document.createElement("p");
// para.innerText="Hi i am swathi";
// let box=document.querySelector(".box");
// box.appendChild(para);
// box.insertAdjacentElement("beforebegin",para);
// box.insertAdjacentElement("afterbegin",para);
// box.insertAdjacentElement("beforeend",para);
// box.insertAdjacentElement("afterend",para);



// let btn = document.createElement("button");
// btn.innerText="Click Me"
// para.appendChild(btn);
// // para.append(btn);
// // para.prepend(btn);
// para.removeChild(btn);
// para.remove();


// Example question do by comenting body part in html (except script link) and css

// let para=document.createElement("p");
// para.innerText="Hey i am Red";
// // para.style.color="red";
// para.classList.add("red");
// let body=document.querySelector("body");
// body.appendChild(para);
// let h3=document.createElement("h3");
// h3.innerText="i am blue h3";
// h3.classList.add("blue");
// body.appendChild(h3);
// let div=document.createElement("div");
// div.style.borderColor="Black";
// div.style.backgroundColor="pink";
// body.appendChild(div);
// let h1=document.createElement("h1");
// h1.innerText="I am in h1 div";
// let para1 =document.createElement("p");
// para1.innerText="Me too";
// div.appendChild(h1);
// div.appendChild(para1);

// practice question
// let input = document.createElement("input");
// let button = document.createElement("button");
// button.innerText="click ME!";
// let body=document.querySelector("body");
// body.append(input);
// button.setAttribute("id","btn");
// input.setAttribute("placeholder","username");
// body.append(button);

// let btn = document.querySelector("#btn");
// btn.classList.add("bstyle");
// let h1= document.createElement("h1");
// h1.innerText="DOM Practice";
// h1.classList.add("hstyle");
// body.append(h1);
// let para=document.createElement("p");
// para.innerHTML="apna <b>college</b>";
// body.append(para);

// let btn = document.querySelector("button");
// console.dir(btn);
// btn.onclick=function(){
//     console.log("hello");
// };

// function sayHello(){
//     console.log("hello hi");
// };
// function greet(){
//     console.log("How are you");
// }

// let bt=document.querySelectorAll("button");
// for(bts of bt){
//     // here function overrrides only grret is executed
//     bts.onclick=sayHello;
//     bts.onclick=greet;
//     bts.onmouseenter=function(){
//         console.log("hovered");
//     }
// }

// use event listners to avoid multiple function case

// for(bts of bt){
//     bts.addEventListener("click",sayHello);
//     bts.addEventListener("click",greet);    

// }
// let btn = document.querySelector("button");
// btn.addEventListener("click",function(){
//     let h3=document.querySelector("h3");
//     let random=randomColor();
//     h3.innerHTML=random;
//     console.log("h3 changed");
//     let div = document.querySelector("div");
//     div.style.backgroundColor=random;
//     console.log("div changed");

    
// })
// function randomColor(){
//     let red= Math.floor(Math.random()*255);
//     let green= Math.floor(Math.random()*255);
//     let blue= Math.floor(Math.random()*255);
//     let color=`rgb(${red},${green},${blue})`;
//     return color;


// }
// let para=document.querySelector("p");
// para.addEventListener("click",function(){
//     console.log("clicked");

// })
// let div = document.querySelector("div");
// div.addEventListener("mouseenter",function(){
//     console.log("hovered on div");
// })

// let btn = document.querySelector("button");
// let p= document.querySelector("p");
// let h1=document.querySelector("h1");
// function changeColor(e){
//     console.dir(e);
//     console.log(this.innerText);
//     this.style.backgroundColor="blue";

// }
// btn.addEventListener("click",changeColor);
// p.addEventListener("click",changeColor);
// h1.addEventListener("click",changeColor);

// Key board events
// let input=document.querySelector("input");
// input.addEventListener("keypress",function(e){
//     console.log("key pressed")
//     console.log(e.key);
//     console.log(e.code);

// });
// input.addEventListener("keyup",function(e){
//     console.log("key released")
//     console.log(e.key);
//     console.log(e.code);

// });
// input.addEventListener("keydown",function(e){
//     console.log(e.code);
//     if(e.code=="ArrowUp"){
//         console.log("moved forward")
//     }
//     else if(e.code=="ArrowDown"){
//         console.log("moved backward")
//     }
//     else if(e.code=="ArrowLeft"){
//         console.log("moved left")
//     }
//     else if(e.code=="ArrowRight"){
//         console.log("moved right")
//     }
    

// });


// forms
// let form = document.querySelector("form");
// form.addEventListener("submit",function(e){
//     e.preventDefault();
//     let user= this.elements[0];
//     let pass= this.elements[1];

//     // let user= document.querySelector("#user");
//     // let pass= document.querySelector("#pass");
//     console.log(user.value);
//     console.log(pass.value);


//     console.log("form submitted");
// })

// let user = document.querySelector("#user");
// user.addEventListener("change",function(){
//     console.log("change event");
//     console.log(user.value);
// })
// user.addEventListener("input",function(){
//     console.log(user.value);
//     console.log("input event");

// })
// let text=document.querySelector("#text");
// let p=document.querySelector("p");
// text.addEventListener("input",function(){
//     console.log(text.value);
//     p.innerText=text.value;
// })

// let div = document.querySelector("div");
// div.addEventListener("mouseout",function(){
//     console.log("hovered on div");
// });

// document.getElementById('scrollBox').addEventListener('scroll', function() {
//     console.log("Div is being scrolled!");
//   });
// let btn = document.querySelector("button");
// btn.addEventListener("click",function(){
//     btn.style.backgroundColor="green";
// })
// let h3 = document.querySelector("h3");
// let inp = document.querySelector("input");

// inp.addEventListener("input", function(e) {
//     // Remove all characters except a-z, A-Z, and space
//     let filtered = inp.value.replace(/[^a-zA-Z ]/g, '');
//     inp.value = filtered;
//     h3.innerText = filtered;
// });

// Even bubling
// let div = document.querySelector("div");
// let ul= document.querySelector("ul");
// let lis= document.querySelectorAll("li");
// div.addEventListener("click",function(e){
//     console.log("div clicked");
// })
// ul.addEventListener("click",function(e){
//     e.stopPropagation();
//     console.log("ul clicked");
// })
// for(li of lis){
//     li.addEventListener("click",function(e){
//     e.stopPropagation();

//     console.log("li clicked");
// });

// };

// Breakpoint (call stack)
// function one(){
//     return 1;
// }
// function two(){
//     return one()+one();
// }
// function three(){
//     let ans= two()+one();
//     console.log(ans);
// }
// three();

// Call back hell
// h1=document.querySelector("h1");
//  function changeColor(color,delay,nextcolorchange){
//     setTimeout(()=>{
//       h1.style.color=color;
//       if(nextcolorchange)
//       nextcolorchange();
//      },delay);
     
//    }
// changeColor("red",1000,()=>{
//    changeColor("yellow",1000,()=>{
//       changeColor("green",1000,()=>{
//          changeColor("blue",1000);
//       });
//    });
// });
// call back hell another eaxmple
// function saveToDb(data,sucess,failure) {
//    let internetSpeed=Math.floor(Math.random()*10)+1;
//    if(internetSpeed>4){
//       sucess();
//    }
//    else{
//       failure();
//    }
// }
// saveToDb(
//    "Apna College",
//    ()=>{
//       console.log("data1 was saved");
//       saveToDb(
//          "HELLO",
//          ()=>{
//             console.log("data2 was saved");
//             saveToDb(
//                "how r u",
//                ()=>{
//                   console.log("data3 was saved");
//                },
//                ()=>{
//                   console.log("failure3:weak connection")
//                }
//             );
//          },
//          ()=>{
//             console.log("failure2:weak connection")
//          }
//       );
//    },
//    ()=>{
//       console.log("failure1:weak connection")
//    }
// );
   
// // // with promises
// function changeColor(color,delay){
//     return new Promise((resolve,reject)=>{
//       setTimeout(()=>{
//       h1.style.color=color;
//       resolve("Color sucessfully changed");
//       reject("sorry color chang is failed");
//      },delay);


//     })
     
//    }

// let request=changeColor("red",1000);
// console.log(request);

// request
//    .then((result)=>{
//       console.log(result);
//       console.log("red was completed");
//       return changeColor("yellow",1000);
//       })
//    .then((result)=>{
//       console.log(result);

//       console.log("yellow was completed");
//       return changeColor("green",1000);
//       })
//    .then((result)=>{
//       console.log(result);

//       console.log("green was completed");
//       return changeColor("Blue",1000);
//       })
//    .then((result)=>{
//       console.log(result);

//       console.log("blue was completed");
      
//       })
//    .catch((error)=>{
//       console.log(error);

//       console.log("cannot complete color changing");
//    });

// 2 nd problem with promises

function saveToDb(data) {
   return new Promise((sucess,failure)=>{
      let internetSpeed=Math.floor(Math.random()*10)+1;
      if(internetSpeed>4){
         sucess("data saved");
      }
      else{
         failure("data failed");
      }

   });
   
}
// saveToDb("apna college"); write in console to see ouput
let request = saveToDb("apna college")
request
.then(()=>{
   console.log("promise resolved");
   console.log(request);

})
.catch(()=>{
   console.log("promise not resolved");
   console.log(request);

})






