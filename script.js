document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("todo-form");
    const input = document.getElementById("todo-input");
    const list = document.getElementById("todo-list");

    form.addEventListener("submit", function (e) {
      e.preventDefault(); // Prevent form from submitting
      addTodo();
    });

    function addTodo() {
      const taskText = input.value.trim();
      if (taskText === "") return;

      const li = document.createElement("li");
      li.textContent = taskText;

      // Add done functionality
      li.addEventListener("click", () => {
        li.classList.toggle("completed");
      });

      // Add delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "❌";
      deleteBtn.style.marginLeft = "10px";
      deleteBtn.onclick = () => li.remove();
      li.appendChild(deleteBtn);

      list.appendChild(li);
      input.value = "";
    }
  });
