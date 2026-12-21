
let input = document.querySelector(".task");
let addTask = document.querySelector(".add");
let deleteBtn = document.querySelector(".delete");
let taskList = document.querySelector(".task-list");

addTask.addEventListener("click", function() {

    if (input.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.innerText = input.value;

    // Done Button
    let doneBtn = document.createElement("button");
    doneBtn.innerText = "Done";

    doneBtn.addEventListener("click", function() {
        li.style.textDecoration = "line-through";
    });

    // Delete Button
    let btn = document.createElement("button");
    btn.innerText = "Delete";

    btn.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(doneBtn);
    li.appendChild(btn);

    taskList.appendChild(li);

    input.value = "";
});

// Clear All Button
deleteBtn.addEventListener("click", function() {
    taskList.innerHTML = "";
});
