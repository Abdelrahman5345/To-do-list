let inputBox = document.getElementById("input");
let Container = document.getElementById("list-container");
function addTask() {
    if (inputBox.value === '') {
        alert("You must write something.")
    }else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        Container.appendChild(li);
        let span = document.createElement("span")
        span.innerHTML = "\u00d7"
        li.appendChild(span)
    }
}
inputBox.value = '';

Container.addEventListener("click",function(e){
    if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
    }
}, false);