// Signing In Variables
const signInContainer = document.querySelector(".sign-in-container")
const signInBtn = document.querySelector("#sign-in-btn")
const usernameInput = document.querySelector("#username-input input")
const usernameError = document.querySelector("#username-input span")
const emailInput = document.querySelector("#email-address-input input")
const emailError = document.querySelector("#email-address-input span")
const ageInput = document.querySelector("#age-input input")
let usernameIsValid = true
let emailIsValid = true


// Sidebar Variables
const sidebar = document.querySelector(".sidebar")
const usernameDisplay = document.querySelector(".sidebar-username span")
const closeSidebarBtn = document.querySelector(".sidebar-toggle")
const sidebarText = document.querySelector(".sidebar-toggle span")
const addTaskSidebarBtn = document.querySelector(".add-task")
const mainBody = document.querySelector("main")
const openSidebarBtn = document.querySelector("main .sidebar-toggle")
const sidebarText2 = document.querySelector("main .sidebar-toggle span")
const myProjectsBtn = document.querySelector(".my-projects-btn")
const completedTasksBtn = document.querySelector(".completed-tasks")


// Add Tasks Variables
const addTaskBox = document.querySelector(".add-tasks-container")
const taskTextInput = document.getElementById("task-input")
const taskDescription = document.getElementById("task-description")
const priorityBtn = document.getElementById("priority-btn")
const priorityBox = document.querySelector(".task-priority-box")
let priorities = document.querySelectorAll(".priority-level")
const priority1 = document.getElementById("priority-1")
const priority2 = document.getElementById("priority-2")
const priority3 = document.getElementById("priority-3")
const priority4 = document.getElementById("priority-4")
let selectedPriority = "priority-4-check-mark"
const categoryBtn = document.getElementById("category-btn")
const categoryBox = document.querySelector(".task-category-box")
let categories = document.querySelectorAll(".category-label")
const personalCategory = document.getElementById("personal-category")
const otherCategory = document.getElementById("other-category")
const errandsCategory = document.getElementById("errands-category")
const workCategory = document.getElementById("work-category")
const choresCategory = document.getElementById("chores-category")
let selectedCategory = "chores"
const cancelTaskBtn = document.getElementById("cancel-task-btn")
const addTaskBtn = document.getElementById("add-task-btn")


// My Projects Variables
const myProjectsPage = document.querySelector(".my-projects-section")
const choresCategoryBox = document.querySelector("#chores-category-container")
const workCategoryBox = document.querySelector("#work-category-container")
const personalCategoryBox = document.querySelector("#personal-category-container")
const otherCategoryBox = document.querySelector("#other-category-container")
const errandsCategoryBox = document.querySelector("#errands-category-container")


// Completed Tasks Variables
const completedTasksPage = document.querySelector(".completed-projects-section")
let completedTasksCounter = 0
const completedTasksBox = document.getElementById("counter")


// Signing In Events
signInBtn.addEventListener("click", () => {
    if (usernameInput.value.trim() === "") {
        usernameError.style.visibility = "visible"
        usernameInput.style.border = "2px solid #A31D1D"
        usernameIsValid = false
    }
    else {
        usernameError.style.visibility = "hidden"
        usernameInput.style.border = "1px solid rgb(175, 175, 175)"
        usernameIsValid = true
    }

    if (emailInput.value.trim() === "" || !isValidEmail(emailInput.value.trim())) {
        emailError.style.visibility = "visible"
        emailInput.style.border = "2px solid #A31D1D"
        emailIsValid = false
    }
    else {
        emailError.style.visibility = "hidden"
        emailInput.style.border = "1px solid rgb(175, 175, 175)"
        emailIsValid = true
    }

    if (usernameIsValid && emailIsValid) {
        signInContainer.classList.add("hide")
    }

    usernameDisplay.textContent = usernameInput.value
})
usernameInput.addEventListener("keyup", pressEnterUsername)
emailInput.addEventListener("keyup", pressEnterEmail)
ageInput.addEventListener("keyup", pressEnterAge)


// Sidebar Events
closeSidebarBtn.addEventListener("click", () => {
    sidebar.classList.add("close")
    mainBody.style.width = "100%"
    sidebarText.style.visibility = "hidden"
    openSidebarBtn.classList.add("visible")
})
closeSidebarBtn.addEventListener("mouseover", () => {
    sidebarText.style.visibility = "visible"
})
closeSidebarBtn.addEventListener("mouseout", () => {
    sidebarText.style.visibility = "hidden"
})
openSidebarBtn.addEventListener("click", () => {
    sidebar.classList.remove("close")
    mainBody.style.width = "75%"
    sidebarText2.style.visibility = "hidden"
    openSidebarBtn.classList.remove("visible")
})
openSidebarBtn.addEventListener("mouseover", () => {
    sidebarText2.style.visibility = "visible"
})
openSidebarBtn.addEventListener("mouseout", () => {
    sidebarText2.style.visibility = "hidden"
})


// Add Tasks Events
taskTextInput.addEventListener("click", () => {
    categoryBox.classList.remove("visible")
    priorityBox.classList.remove("visible")
})
taskDescription.addEventListener("click", () => {
    categoryBox.classList.remove("visible")
    priorityBox.classList.remove("visible")
})
priorityBtn.addEventListener("click", () => {
    priorityBox.classList.toggle("visible")
    categoryBox.classList.remove("visible")
})
categoryBtn.addEventListener("click", () => {
    categoryBox.classList.toggle("visible")
    priorityBox.classList.remove("visible")
})
cancelTaskBtn.addEventListener("click", () => {
    addTaskBox.classList.remove("show")
    taskTextInput.value = ""
    taskDescription.value = ""
    categories.forEach(category => category.classList.remove("selected"))
    priorities.forEach(priority => priority.classList.remove("selected"))
    selectedCategory = "chores"
    selectedPriority = "priority-4-check-mark"
})
addTaskSidebarBtn.addEventListener("click", () => {
    addTaskBox.classList.add("show")
})
taskTextInput.addEventListener("input", () => {
    addTaskBtn.style.opacity = "1"
    addTaskBtn.style.pointerEvents = "auto"
})


// My Projects Events
myProjectsBtn.addEventListener("click", () => {
    myProjectsBtn.classList.add("btn-clicked")
    completedTasksBtn.classList.remove("btn-clicked")
    myProjectsPage.classList.add("show")
    completedTasksPage.classList.remove("show")
})
categories.forEach(category => {
    category.addEventListener("click", function () {
        categories.forEach(item => item.classList.remove("selected"))
        selectedCategory = this.textContent.toLowerCase().trim()
        this.classList.add("selected")
        categoryBox.classList.remove("visible")
    })
    selectedCategory = "chores"
})
priorities.forEach(priority => {
    priority.addEventListener("click", function () {
        priorities.forEach(level => level.classList.remove("selected"))
        selectedPriority = this.id + "-check-mark"
        this.classList.add("selected")
        priorityBox.classList.remove("visible")
    })
    selectedPriority = "priority-4-check-mark"
})
addTaskBtn.addEventListener("click", () => {
    if (taskTextInput.value.trim() !== "") {
        addTaskBox.classList.remove("show")
        addTaskBtn.style.opacity = "1"
        categoryBox.classList.remove("visible")
        priorityBox.classList.remove("visible")
        addTask()
        categories.forEach(category => category.classList.remove("selected"))
        priorities.forEach(priority => priority.classList.remove("selected"))
        selectedCategory = "chores"
        selectedPriority = "priority-4-check-mark"
        taskTextInput.value = ""
        taskDescription.value = ""
    }
    else {
        addTaskBtn.style.opacity = ".5"
        categoryBox.classList.remove("visible")
        priorityBox.classList.remove("visible")
    }
    addTaskBtn.style.opacity = ".5"
})
taskTextInput.addEventListener("input", () => {
    if (taskTextInput.value.trim() !== "") {
        addTaskBtn.style.pointerEvents = "auto"
    }
    else {
        addTaskBtn.style.pointerEvents = "none"
        addTaskBtn.style.opacity = ".5"
    }
})


// Completed Tasks Events
completedTasksBtn.addEventListener("click", () => {
    completedTasksBtn.classList.add("btn-clicked")
    myProjectsBtn.classList.remove("btn-clicked")
    myProjectsPage.classList.remove("show")
    completedTasksPage.classList.add("show")
})


// Signing In Functions
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailPattern.test(email)
}

function pressEnterUsername(event) {
    if (event.keyCode == 13) {
        if (usernameInput.value.trim() === "") {
            usernameError.style.visibility = "visible"
            usernameInput.style.border = "2px solid #A31D1D"
            usernameIsValid = false
        }
        else {
            usernameError.style.visibility = "hidden"
            usernameInput.style.border = "1px solid rgb(175, 175, 175)"
            usernameIsValid = true
        }

        if (emailInput.value.trim() === "" || !isValidEmail(emailInput.value.trim())) {
            emailError.style.visibility = "visible"
            emailInput.style.border = "2px solid #A31D1D"
            emailIsValid = false
        }
        else {
            emailError.style.visibility = "hidden"
            emailInput.style.border = "1px solid rgb(175, 175, 175)"
            emailIsValid = true
        }

        if (usernameIsValid && emailIsValid) {
            signInContainer.classList.add("hide")
        }

        usernameDisplay.textContent = usernameInput.value
    }
}

function pressEnterEmail(event) {
    if (event.keyCode == 13) {
        if (usernameInput.value.trim() === "") {
            usernameError.style.visibility = "visible"
            usernameInput.style.border = "2px solid #A31D1D"
            usernameIsValid = false
        }
        else {
            usernameError.style.visibility = "hidden"
            usernameInput.style.border = "1px solid rgb(175, 175, 175)"
            usernameIsValid = true
        }

        if (emailInput.value.trim() === "" || !isValidEmail(emailInput.value.trim())) {
            emailError.style.visibility = "visible"
            emailInput.style.border = "2px solid #A31D1D"
            emailIsValid = false
        }
        else {
            emailError.style.visibility = "hidden"
            emailInput.style.border = "1px solid rgb(175, 175, 175)"
            emailIsValid = true
        }

        if (usernameIsValid && emailIsValid) {
            signInContainer.classList.add("hide")
        }

        usernameDisplay.textContent = usernameInput.value
    }
}

function pressEnterAge(event) {
    if (event.keyCode == 13) {
        if (usernameInput.value.trim() === "") {
            usernameError.style.visibility = "visible"
            usernameInput.style.border = "2px solid #A31D1D"
            usernameIsValid = false
        }
        else {
            usernameError.style.visibility = "hidden"
            usernameInput.style.border = "1px solid rgb(175, 175, 175)"
            usernameIsValid = true
        }

        if (emailInput.value.trim() === "" || !isValidEmail(emailInput.value.trim())) {
            emailError.style.visibility = "visible"
            emailInput.style.border = "2px solid #A31D1D"
            emailIsValid = false
        }
        else {
            emailError.style.visibility = "hidden"
            emailInput.style.border = "1px solid rgb(175, 175, 175)"
            emailIsValid = true
        }

        if (usernameIsValid && emailIsValid) {
            signInContainer.classList.add("hide")
        }

        usernameDisplay.textContent = usernameInput.value
    }
}


// Add Tasks Functions
function addTask() {
    const ul = document.getElementById(selectedCategory)
    const newTask = document.createElement("li")
    const taskText = taskTextInput.value.trim()
    const taskInfo = taskDescription.value.trim()

    newTask.innerHTML = `<div class="${selectedPriority} remove-task">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
    class="bi bi-check" viewBox="0 0 16 16">
    <path
    d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425z" />
    </svg>
    </div>
    <div>
    <p>${taskTextInput.value.trim()}</p>
    <span>${taskDescription.value.trim()}</span>
    </div>
    `
    ul.appendChild(newTask)

    let taskCheckBox = newTask.querySelector(".remove-task")
    taskCheckBox.addEventListener("click", () => {
        newTask.classList.add("hide")

        const completedContainer = document.querySelector("#completed-tasks")
        const completedTask = document.createElement("li")

        completedTask.innerHTML = `   
            <div>
                <svg fill="currentColor" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" 
	            width="24" height="24" viewBox="0 0 305.002 305.002"
	            xml:space="preserve">
                    <g>
	                    <g>
		                    <path d="M152.502,0.001C68.412,0.001,0,68.412,0,152.501s68.412,152.5,152.502,152.5c84.089,0,152.5-68.411,152.5-152.5
			                S236.591,0.001,152.502,0.001z M152.502,280.001C82.197,280.001,25,222.806,25,152.501c0-70.304,57.197-127.5,127.502-127.5
			                c70.304,0,127.5,57.196,127.5,127.5C280.002,222.806,222.806,280.001,152.502,280.001z"/>
		                    <path d="M218.473,93.97l-90.546,90.547l-41.398-41.398c-4.882-4.881-12.796-4.881-17.678,0c-4.881,4.882-4.881,12.796,0,17.678
			                l50.237,50.237c2.441,2.44,5.64,3.661,8.839,3.661c3.199,0,6.398-1.221,8.839-3.661l99.385-99.385
			                c4.881-4.882,4.881-12.796,0-17.678C231.269,89.089,223.354,89.089,218.473,93.97z"/>
	                    </g>
                    </g>
                </svg>
            <span>Completed task:  </span>
            <p>${taskText}</p>
            </div>
        `

        completedContainer.appendChild(completedTask)

        completedTasksCounter++
        completedTasksBox.textContent = completedTasksCounter
        console.log(completedTasksCounter);
        
    })
}