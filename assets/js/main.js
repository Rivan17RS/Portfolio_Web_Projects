
const date = document.querySelector('#date')
const list = document.querySelector('#list')
const input = document.querySelector('#input')
const buttonEnter = document.querySelector('#enter')
const clearBtn = document.querySelector('#clear-completed')

const check = 'fa-check-circle'
const uncheck = 'fa-circle'
const lineThrough = 'line-through'
let LIST = []
let id = 0

const DATE = new Date()
date.innerHTML = DATE.toLocaleDateString('en-US', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    hour12: true
})

function addTask(task, id, done, deleted) {
    if (deleted) return
    const DONE = done ? check : uncheck
    const LINE = done ? lineThrough : ''

    const element = `
    <li>
        <i class="far ${DONE}" data="done" id="${id}"></i>
        <p class="text ${LINE}" contenteditable="false">${task}</p>
        <i class="fas fa-pen edit" data="edit" id="${id}"></i>
        <i class="fas fa-trash de" data="deleted" id="${id}"></i>
    </li>`
    list.insertAdjacentHTML('beforeend', element)
}

function taskDone(element) {
    element.classList.toggle(check)
    element.classList.toggle(uncheck)
    element.parentNode.querySelector('.text').classList.toggle(lineThrough)
    const index = parseInt(element.id)
    LIST[index].done = !LIST[index].done
}

function taskDeleted(element) {
    element.parentNode.remove()
    const index = parseInt(element.id)
    LIST[index].deleted = true
}

function taskEdit(element) {
  const textEl = element.parentNode.querySelector('.text')
  const index = LIST.findIndex(item => item.id == element.id)

  if (textEl.isContentEditable) {
    textEl.contentEditable = false
    LIST[index].name = textEl.textContent.trim()
    localStorage.setItem('TODOLIST', JSON.stringify(LIST))
  } else {
    textEl.contentEditable = true
    textEl.focus()
  }
}

buttonEnter.addEventListener('click', () => {
    const task = input.value
    if (task) {
    addTask(task, id, false, false)
    LIST.push({ name: task, id: id, done: false, deleted: false })
    localStorage.setItem('TODOLIST', JSON.stringify(LIST))
    input.value = ''
    id++
    }
})

document.addEventListener('keyup', function (event) {
    if (event.key === 'Enter') {
    const task = input.value
    if (task) {
        addTask(task, id, false, false)
        LIST.push({ name: task, id: id, done: false, deleted: false })
        localStorage.setItem('TODOLIST', JSON.stringify(LIST))
        input.value = ''
        id++
    }
    }
})

list.addEventListener('click', function (event) {
    const element = event.target
    const action = element.getAttribute('data')

    if (action === 'done') {
    taskDone(element)
    } else if (action === 'deleted') {
    taskDeleted(element)
    } else if (action === 'edit') {
    taskEdit(element)
    }
    localStorage.setItem('TODOLIST', JSON.stringify(LIST))
})

clearBtn.addEventListener('click', () => {
  LIST = LIST.filter(task => !task.done)
  LIST.forEach((task, index) => task.id = index)
  list.innerHTML = ''
  id = LIST.length
  loadList(LIST)
  localStorage.setItem('TODOLIST', JSON.stringify(LIST))
})

function loadList(data) {
    list.innerHTML = ''
    data.forEach(task => addTask(task.name, task.id, task.done, task.deleted))
}

let data = localStorage.getItem('TODOLIST')
if (data) {
    LIST = JSON.parse(data)
    id = LIST.length
    loadList(LIST)
}