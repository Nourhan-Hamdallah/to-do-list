const inputtask=document.getElementById("task");
const list=document.getElementById("task_list");
const btn=document.querySelector(".btn");
//add new task
function addtask(){
    let value=inputtask.value;
    if(!value){
        alert("you must add a task");
    }
    else{
        let li=document.createElement("li");
        let span=document.createElement("span");

       li.innerHTML=value;
       list.appendChild(li);

       span.innerHTML="&times";
       li.appendChild(span);
    }
    ///creat input after adding a new task
    inputtask.value="";
    set();
}
//add task whan click  to add button
btn.addEventListener("click",addtask);
list.addEventListener("click",function(e){
    
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        set();
    }
    else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
        set();
    }
});
//add funvtion when click enter
inputtask.addEventListener("keydown",function(e){
    if(e.key==="Enter"){
        addtask();
    }
})
//save localstorage
function set(){
    localStorage.setItem("lists",list.innerHTML);
}
function load(){
    list.innerHTML=localStorage.getItem("lists");
}
load();

