// Wait until DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    // Step 1: List all your background images here
    const images = [
        "/IMG/bg1.jpg",
        "/IMG/bg2.jpg",
        "/IMG/bg3.jpg",
        "/IMG/bg4.jpg",
        "/IMG/bg5.jpg"
    ];

    // Step 2: Pick a random image
    const randomImage = images[Math.floor(Math.random() * images.length)];

    // Step 3: Apply the image to header
    const header = document.querySelector("header");
    header.style.background = `url('${randomImage}') center/cover no-repeat`;
});

const toDoForm = document.querySelector(".form-todo");

const toDoInput = document.querySelector(".form-todo input[type='text']");

const toDoList = document.querySelector(".work");
// console.log(toDoList);

toDoForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    const newTodoText = toDoInput.value;
     if (newTodoText === "") return; // do nothing if empty
    const newLi = document.createElement("li");
    const newInnerHtml= `<span>${newTodoText}</span>
            <div class="doneDelete">
              <button class="done">Done</button>
              <button class="delete">Remove</button>
            </div>`;
    newLi.innerHTML = newInnerHtml;
    toDoList.insertAdjacentElement("afterbegin",newLi);
    toDoInput.value = "";
})



// handle done and delete buttons using event delegation
toDoList.addEventListener("click", (e) => {
  if (e.target.classList.contains("done")) {
    const li = e.target.closest("li");
    li.classList.toggle("done-task");
  }

  if (e.target.classList.contains("delete")) {
    const li = e.target.closest("li");
    li.remove();
  }
});



