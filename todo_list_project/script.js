function addTask() {
    let input = document.getElementById("task");
    let value = input.value.trim();

    if (value === "") {
        alert("Enter a task!");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = value;

    span.onclick = function() {
        span.classList.toggle("completed");
    };

    let btn = document.createElement("button");
    btn.innerText = "Delete";

    btn.onclick = function() {
        li.remove();
    };

    li.appendChild(span);
    li.appendChild(btn);
    document.getElementById("list").appendChild(li);

    input.value = "";
}
