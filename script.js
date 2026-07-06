let boxes = document.querySelectorAll(".box");
let btn = document.querySelector("#reset-btn");
let newbutton = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let pera = document.querySelector("#msg")

let turn0= true;

const winner= [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [3,4,5],
    [6,7,8],
    [6,4,2]
];

const resetgame =()=>{
 turn0= true
 enabled();
 msgcontainer.classList.add("hide")
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
       if(turn0){
        box.textContent="x"
        turn0=false
        
       }else{
        box.textContent="o"
        box.style.color="green"
        turn0=true
       }
        box.disabled=true
        checkwinner();
    });
});
 const disabled=()=>{
    for(let box of boxes){
        box.disabled= true;
    }
 }

  const enabled=()=>{
    for(let box of boxes){
        box.disabled= false;
        box.innerText="";
    }
 }

 const showwinner=(winner)=>{
    msg.innerText=`congratulation, winner is ${winner}`;
    msgcontainer.classList.remove("hide")
    disabled();
 }

const checkwinner= ()=>{
    for(let pettern of winner){
      let posivle1=boxes[pettern[0]].innerText;
      let posivle2=boxes[pettern[1]].innerText;
      let posivle3=boxes[pettern[2]].innerText;
      
      if(posivle1 != "" && posivle2 != "" && posivle3 !="" ){
         if(posivle1 === posivle2 && posivle2 === posivle3){
            showwinner(posivle1);
         }
      }
    }
}

newbutton.addEventListener("click",resetgame);
btn.addEventListener("click",resetgame);