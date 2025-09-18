let btn=document.querySelector("button");
let input=document.querySelector("input");
let ul = document.querySelector("ul");
let del = document.querySelector(".delete");

btn.addEventListener("click",function(){
    let item=document.createElement("li");
    item.innerText=input.value;
    let del=document.createElement("button");
    del.innerText="Delete";
    del.classList.add("delete");
    item.appendChild(del);
    ul.appendChild(item);
    input.value="";
});

// bellow code not works for new buttons as evnetlistner only works for existing element so we used event delegtation to over come this
// let delBtns=document.querySelectorAll(".delete");
// for(delBtn of delBtns){
//     delBtn.addEventListener("click",function(){
//         let par= this.parentElement;
//         par.remove();
//     });

// }

ul.addEventListener("click",function(e){
    if(e.target.nodeName=="BUTTON"){
        let item=e.target.parentElement;
        item.remove();
    }
})
    
