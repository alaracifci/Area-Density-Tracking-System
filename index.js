//change the count-el in the HTML to reflect the new count
let countEl = document.getElementById("count-el")
let statusEl = document.getElementById("status-el")
let saveEl = document.getElementById("save-el")

//intialize the count=0
let count = 0

//increment function
function increment() {
    count += 1
    countEl.innerText = count
    updateStatus()

    countEl.classList.add("animate")
    setTimeout(() => {
        countEl.classList.remove("animate")
    }, 200)
}

//decrease function
function decrease() {
    if (count > 0) {
        count -= 1
        countEl.innerText = count
        updateStatus()
    }
}

//save function
function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
    updateStatus()
}

//status
function updateStatus() {
    if (count <= 10) {
        statusEl.textContent = "CALM";
        statusEl.className = "status calm";
    }
    else if (count <= 20) {
        statusEl.textContent = "BUSY";
        statusEl.className = "status busy";
    }
    else {
        statusEl.textContent = "CRITICAL";
        statusEl.className = "status critical";
    }
}

//ilk yüklemede status gelsin
updateStatus()



