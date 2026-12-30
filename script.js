    console.log("entered");

document.getElementById("date").textContent=new Date().toLocaleDateString("en-US",{
     weekday: "long",
    month: "long",
    day: "numeric"    
})

function addTask() {
    window.location.href = "task.html";
}
function TaskAdded()
{
    event.preventDefault();

    let task = {
        title: document.getElementById("title").value,
        description: document.getElementById("desicription").value,
        dueDate: document.getElementById("date").value,
        technologies: document.getElementById("technologies").value
    };

    console.log(task);
    
    setTimeout(() => {
        window.location.href = "index.html";
    }, 2000);
    alert("Task Successfully Added")

    
}
