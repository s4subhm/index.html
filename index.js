//main
let arr=[
];

console.log(arr);

let addBtn=document.createElement("button");
let mainDiv=document.getElementById("Div");
addBtn.innerText="ADD TASK ";
addBtn.classList="border-2 border-blue-500 m-10";
mainDiv.appendChild(addBtn);

//show button 
let showBtn= document.createElement("button")
showBtn.innerText="show";
showBtn.classList="border-2 bg-blue-300";
mainDiv.appendChild(showBtn);

//frame1
let frame1=document.createElement("div");
mainDiv.appendChild(frame1);

frame1.classList="border-3 border-purple-400 flex-flex-col  w-70 p-10 ";

//frame2
let frame2=document.createElement("div");
mainDiv.appendChild(frame2);
frame2.style.display="none"
frame2.classList="border-3 border-green-400 p-5";

  //task 
    let task=document.createElement("input");
    task.classList="border-2 border-red-400 p-2 mr-5 mb-3";
    task.placeholder="enter task"
    frame1.appendChild(task);
  //task description 
    let taskdescription=document.createElement("textarea")
    taskdescription.classList="border-2 border-indigo-300 ";
    taskdescription.placeholder="Enter task description";
    frame1.appendChild(taskdescription);

    //add task 
    let addTask=document.createElement("button")
    addTask.innerText="addTask";
    addTask.classList="border-3 border-pink-300 m-3";
    frame1.appendChild(addTask);
    
    // frame2 Div
    let frame2Div=document.createElement("div");
    frame2Div.classList="border-3 border-cyan-500 m-4 p-10  ";
    frame2Div.innerText="There is not any task, Please add a task !";


    showBtn.addEventListener("click",()=>
    {
        showtoggle();
    });

    addBtn.addEventListener("click",() =>{
        
        hide(); 

    });


addTask.addEventListener("click",()=>{
    if(task.value=="" || taskdescription.value=="")
    {
        alert("Enter task and its description");
        return;
    }
    let p =document.createElement("p");
    p.classList="border-3 border-purple-400 p-2 mb-2";
    let p1 =document.createElement("p");
    p1.classList="border-3 border-purple-400 p-2  ";
    

    p.innerText=task.value;
    p1.innerText=taskdescription.value;

    showBtn.innerText="Hide";

    //button
    let editBtn=document.createElement("button");
    editBtn.innerText="📝"
    editBtn.classList="basis-1/3";
    editBtn.addEventListener("click",() =>{
            let del= new Date();
            let BtnId=del.getTime();
            frame2.style.display="none"
            frame1.style.display="block"
    });   

    let DelBtn=document.createElement("button");
    DelBtn.innerText="🚮";
    DelBtn.classList="basis-1/3";
    DelBtn.addEventListener("click",() =>{
            let del= new Date();
            let BtnId=del.getTime();
          
            p.remove();
            p1.remove();
        });
    

    let DoneBtn=document.createElement("button");
    DoneBtn.innerText="✔️";
    DoneBtn.classList="basis-1/3";
    DoneBtn.addEventListener("click",() =>{
            let del= new Date();
            let BtnId=del.getTime();
             p.classList=" line-through basis-1/3 bg-green-200 border-3 border-purple-400 p-2 mb-2";
             p1.classList=" line-through basis-1/3 bg-green-200 border-3 border-purple-400 p-2 mb-2";
        });

    DoneBtn.addEventListener("dblclick",() =>{
            let del= new Date();
            let BtnId=del.getTime();
             p.classList="  border-3 border-purple-400 p-2 mb-2";
             p1.classList="border-3 border-purple-400 p-2 mb-2";
        });

    frame2.appendChild(p);
    frame2.appendChild(p1);
    
    p1.appendChild(editBtn);
    p1.appendChild(DelBtn);
    p1.appendChild(DoneBtn);
    frame1.style.display="none";
    frame2.style.display="block";
    
});
function hide()
{
    if(frame1.style.display!="none")
    {
        frame2.style.display="block";
        frame1.style.display="none";
    }
    else
    {
        frame2.style.display="none";
        frame1.style.display="block";
    }
    showBtn.innerText="Show";
};

function showtoggle()
{
    hide();
    
    if(frame2.style.display=="block")
    {
        showBtn.innerText="Hide"
    }
    else
    {
        showBtn.innerText="Show"
    }
    div();

};

function div()
{
    if(frame2.textContent=="")
    {
        frame2.appendChild(frame2Div)
    }
    else 
    {
        frame2.removeChild(frame2Div);
    }
};


function localStorageSetData()
{
    localStorage.setItem("Task", JSON.stringify("arr"));
};


function localStorageGetData()
{
    JSON.parse(localStorage.getItem("task"));
};
