
let form=document.getElementById("form")

const allTasks = []

const validateForm = (event) => {

    event.preventDefault()

    let display = document.getElementById("display")

    let userinput = event.target.ui 

    display.innerHTML = "hello"

   /* allTasks.forEach((task)) => {
        console.log(task);
    });*/

    allTasks.push(userinput.value);

    display.innerHTML = ""

    display.innerHTML += allTasks.map((task ,index) =>

        `<li>${task} <button onclick="deleteTask(${index})">delete</button></li>`
);
    //.join("");

    //allTasks.push(event.target.ui.value)

userinput.value = ""
    

};

 form.addEventListener('submit',validateForm)

function deleteTask(index){

    allTasks.splice(index, 1);

    let dispaly = document.getElementById("display");

    display.innerHTML = allTasks.map((task, i) => 

        `<li>${task} <button onclick="deleteTasks(${i})">delete</button></li>`
    );

   // .join("");
}