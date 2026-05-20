

const inputField = document.getElementById("input-field");
const listContainer = document.getElementById("list-container");
const button = document.getElementById("input-btn");


function loadTasks() {    //  this will load data when page refreshes

    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(function(task) {
        let li = document.createElement("li");
        li.innerHTML = task.text;

        if (task.checked) {
            li.classList.add("checked");
        }

        let symbol = document.createElement("span");
        symbol.innerHTML = "\u00d7";
        li.appendChild(symbol);

        listContainer.appendChild(li);
    });
}

function saveTasks() {     //  this will save data into local storage
    
    const allLi = listContainer.querySelectorAll("li");
    const tasks = [];

    allLi.forEach(function(li) {
       tasks.push({
          text: li.firstChild.textContent,
          checked: li.classList.contains("checked")
       });
    });

    localStorage.setItem("tasks",JSON.stringify(tasks));
}


function taskonSymbol(e) {
     
    if(e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveTasks();
    }

    else if(e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveTasks();
    } 
}

function addTaskonButton() {

    const text = inputField.value;

    if(text === '') {
        alert("You must write something");
    }

    else {
        let li = document.createElement("li");
        li.innerHTML = text;
        listContainer.appendChild(li);
         
        let symbol = document.createElement("span");
        symbol.innerHTML = "\u00d7";
        li.appendChild(symbol);

        saveTasks();
    }
    inputField.value = "";
}

button.addEventListener('click',addTaskonButton);

listContainer.addEventListener("click" , taskonSymbol);

loadTasks();
