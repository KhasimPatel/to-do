
// let btn = document.querySelector("button");
// btn.addEventListener("click" , function () {
//     let red = Math.floor(Math.random() * 255);
//     let green = Math.floor(Math.random() * 255);
//     let blue = Math.floor(Math.random() * 255);

//     let color = "rgb(" + red + "," + green + "," + blue + ")"; 
//     document.getElementById("div").style.backgroundColor = color; 
//     document.getElementById("heading").innerText= color; 
// })


// let p = document.querySelector("p");
// p.addEventListener("click", function(){
//     alert("you was clicked on parah");
// })
// let d = document.querySelector("div");
// d.addEventListener("mouseenter", function(){
//     alert("OnMouseEnter");
// })


// let btn = document.querySelector("button");
// let h1 = document.querySelector("h1");
// let h3 = document.querySelector("h3");
// let p = document.querySelector("p");
// function operation (){
//     this.style.backgroundColor = "red";
// }
// btn.addEventListener("click", operation );
// h1.addEventListener("click", operation );
// h3.addEventListener("click", operation );
// p.addEventListener("click", operation );


// let btn = document.querySelector("button");
// let input = document.querySelector("input");

// input.addEventListener("keydown", function(event){
//     console.log("code = ", event.code);
//     if (event.code == "KeyU") {
//         console.log("key moves upwords");
//     }
//     else if (event.code == "KeyD") {
//         console.log("key moves downwords");
//     }
//     else if (event.code == "KeyR") {
//         console.log("key moves right");
//     }
//     else if (event.code == "KeyL") {
//         console.log("key moves left");
//     }
// })
// input.addEventListener("keypress", function(){
//     alert("hiiii");
// })
// input.addEventListener("keyup", function(){
//     alert("hiiii");
// })

// let form = document.querySelector("form");

// form.addEventListener("submit", function(event){    
//     event.preventDefault(); 
// //    let user = this.elements[0];
// //    let pass = this.elements[1];
// //    console.log(user.value);
// //    console.log(pass.value);

// //    alert(`Hi ${user.value} Your password is set to ${pass.value}`)
// });

// let user = document.querySelector("#user");

// user.addEventListener("change", function(){
//     console.log("change event");
//     console.log("final value = ",this.value);
// });
// user.addEventListener("input", function(){
//     console.log("input event");
//     console.log("final value = ",this.value);
// });


// let input = document.querySelector("#user");
// let p = document.querySelector("p");

// input.addEventListener("input", function (){
//     p.innerText = input.value;
// });

// let div = document.querySelector("div");
// let ul = document.querySelector("ul");
// let lis = document.querySelectorAll("li");

// div.addEventListener("click", function(event){
//     event.stopPropagation();
//     console.log("div clicked");
// });
// ul.addEventListener("click", function(event){
//     event.stopPropagation();
//     console.log("ul clicked");
// });
// for (const li of lis) {
//     li.addEventListener("click", function(){
//       event.stopPropagation();
//         console.log("li clicked");
//     });
// }


let btn = document.querySelector("button");
let input = document.querySelector("input");
let ul = document.querySelector("ul");

btn.addEventListener("click", function () {
    let item = document.createElement("li");
    item.innerText = input.value;

    let del = document.createElement("button");
    del.innerText = "delete";
    del.classList.add("delete");
    item.appendChild(del)
    ul.appendChild(item);
    input.value = "";
});

let delbtns = document.querySelectorAll(".delete");
for (del of delbtns) {
    del.addEventListener("click", function (){
     let par = this.parentElement;
     par.remove();
    });
}