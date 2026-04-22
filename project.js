const button=document.getElementById("butto");
button.addEventListener("click",function(){
    let name=document.getElementById("holder").value;
    let header=document.getElementById("heade");

    if(name.trim()!==""){
        header.innerText="Hello,"+name;
    }
    else{
        header.innerText="Hello";
    }
});


const box1=document.getElementById("box-1");
box1.addEventListener("click",function(){
  box1.style.backgroundColor="red";
});

const box2=document.getElementById("box-2");
box2.addEventListener("click",function(){
  box2.style.backgroundColor="blue";
});

const box3=document.getElementById("box-3");
box3.addEventListener("click",function(){
  box3.style.backgroundColor="green";
});

const box4=document.getElementById("box-4");
box4.addEventListener("click",function(){
  box4.style.backgroundColor="yellow";
});
