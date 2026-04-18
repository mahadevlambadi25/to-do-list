
//📝 To-Do List (with LocalStorage)
//👉 Add, delete, save//




function addNote() {
    const input = document.getElementById("input");
    const noteText = input.value.trim();
    localStorage.setItem("listItem", noteText )
    let store = localStorage.getItem("listItem")


    if (noteText !== "") {
        const list = document.getElementById("list");
        const listItem = document.createElement("li");
        listItem.textContent = store;
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.backgroundColor = "red"
        deleteButton.style.margin = "4px 10PX"
        deleteButton.addEventListener("click", () => {
            list.removeChild(listItem);
        });
        listItem.appendChild(deleteButton);
        list.appendChild(listItem);
        input.value = "";
    } else {
        alert("Please enter a note.");
    }
}

const addButton = document.querySelector(".add-btn");
addButton.addEventListener("click", addNote);

addButton.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addNote();
    }




});











