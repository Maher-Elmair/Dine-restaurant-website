// for a page booking

// time field & option list selectors
let timeNow = document.querySelector('.time-now')
let optionList = document.querySelector('.option-list')
let listItems = document.querySelectorAll('.list-items')

// add and remov class
timeNow.addEventListener("click", () => {
    timeNow.classList.toggle("flip");
    optionList.classList.toggle("active");
})

// Style || Design a option list Specifically justify-Content & display
for (let i = 0; i < listItems.length; i++) {
    listItems[i].addEventListener("click", function () {
        timeNow.children[0].innerHTML =
            listItems[i].children[1].innerHTML;
        for (let n = 0; n < listItems.length; n++) {
            listItems[n].children[0].style.display = "none";
            listItems[n].style.justifyContent = "flex-end";
        }
        this.children[0].style.display = "block";
        this.style.justifyContent = "space-between";
    });
}


// Increment/decrement buttons selectors
let quantity = document.querySelector('#quantity-number')
let incrementButton = document.querySelector('.increment')
let decrementButton = document.querySelector('.decrement')

// Increment button
incrementButton.addEventListener('click', () => {
    const newQuantity = (parseInt(quantity.value) || 0) + 1
    quantity.value = newQuantity
    reservationButton.setAttribute('data-quantity', newQuantity)
})
// Decrement button
decrementButton.addEventListener('click', () => {
    if (quantity.value > 1) {
        const newQuantity = (parseInt(quantity.value) || 0) - 1
        quantity.value = newQuantity
        reservationButton.setAttribute('data-quantity', newQuantity)
    }
})

let form = document.getElementById("form");
let fName = document.getElementById("name");
let email = document.getElementById("email");
let timeHour = document.getElementById("hour");
let timeMinute = document.getElementById("minute");
let dateYear = document.getElementById("year");
let dateMonth = document.getElementById("month");
let dateDay = document.getElementById("day");


form.addEventListener('submit', e => {
    e.preventDefault();
    const fullNameValue = fName.value.trim();
    const emailValue = email.value.trim();

    const timeHourValue = timeHour.value.trim();
    const timeMinuteValue = timeMinute.value.trim();

    const dateYearValue = dateYear.value.trim();
    const dateMonthValue = dateMonth.value.trim();
    const dateDayValue = dateDay.value.trim();

    //Javascript reGex  
    const regEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/g;
    const regName = /[a-zA-Z][^#&<>\"~;$^%{}?]{2,20}$/;
    const regYear = /[12]\d{3}/;
    const regMonth = /(0[1-9]|1[0-2])/;
    const regDay = /(0[1-9]|[12]\d|3[01])/;
    const regHour = /(?:[01]\d|2[0123])/;
    const regMinute = /(?:[012345]\d)/;

    if (fullNameValue === "") {
        error(fName, "full Name Cannot be empty")
    } else if (!fullNameValue.match(regName)) {
        // fName.value = "examole";
        error(fName, "please provide a valid Name")
    } else {
        success(fName);
    }

    if (emailValue === "") {
        error(email, "Email Cannot be empty")
    } else if (!emailValue.match(regEmail)) {
        email.value = "email@examole/com";
        error(email, "please provide a valid email address")
    } else {
        success(email, "Done")
    }

    if (dateYearValue === "" || dateMonthValue === "" || dateDayValue === "") {
        err(dateYear, "This field is incomplete");
        err(dateMonth, "This field is incomplete");
        err(dateDay, "This field is incomplete");
    } else if (!dateYearValue.match(regYear)) {
        err(dateYear, "This Field is not Valid");
    } else if (!dateMonthValue.match(regMonth)) {
        err(dateMonth, "This Field is not Valid");
    } else if (!dateDayValue.match(regDay)) {
        err(dateDay, "This Field is not Valid");
    } else {
        suc(dateYear);
        suc(dateMonth);
        suc(dateDay);
    }

    if (timeHourValue === "" || timeMinuteValue === "") {
        err(timeHour, "This field is incomplete");
        err(timeMinute, "This field is incomplete");
    } else if (!timeHourValue.match(regHour)) {
        err(timeHour, "This Field is not Valid");
    } else if (!timeMinuteValue.match(regMinute)) {
        err(timeMinute, "This Field is not Valid");
    } else {
        suc(timeHour);
        suc(timeMinute);
    }


    if (fName.className === "success" &&
        email.className === "success" &&
        timeHour.className === "success" &&
        timeMinute.className === "success" &&
        dateYear.className === "success" &&
        dateMonth.className === "success" &&
        dateDay.className === "success"
    ) {
        let cDiv = form.children;
        for (var i = 0; i < cDiv.length; i++) {
            cDiv[i].style.display = "none"
        }
        form.style.alignItems = "center";


        const nameOrder = document.createElement("span");
        const nomPeople = document.createElement("span");
        const we = document.createElement("span");

        nameOrder.classList.add("name-order");
        nomPeople.classList.add("nomber-people");
        we.classList.add("we-order");

        nameOrder.innerHTML =
            `thanks for making your reservation <p> ${fName.value}.</p>`

        nomPeople.innerHTML =
            `you reservation for <p> ${quantity.value} people</p> has been reclieved.`

        we.innerText = "we look forward to dining with you !"

        form.appendChild(nameOrder)
        form.appendChild(nomPeople)
        form.appendChild(we)
    }
})


function error(req, message) {
    const formControl = req.parentElement;
    const span = formControl.querySelector("span");
    span.innerText = message || "Error";
    req.className = "error";
    span.className = "error-text";
    form.className = "not";
}

function success(req, message) {
    const formControl = req.parentElement;
    const span = formControl.querySelector("span");
    span.innerText = message || "Done";
    req.className = "success";
    span.className = "success-text";
    form.className = "good";
}
function suc(req, message) {
    const formControl = req.parentElement.parentElement;
    // const formControl = req.parentElement.parentElement.children[0].children[1];
    const span = formControl.querySelector("span");
    span.innerText = message || "Done";
    req.className = "success";
    span.className = "success-text";
    form.className = "good";
}
function err(req, message) {
    const formControl = req.parentElement.parentElement;
    // const formControl = req.parentElement.parentElement.children[0].children[1];
    const span = formControl.querySelector("span");
    span.innerText = message || "Error";
    req.className = "error";
    span.className = "error-text";
    form.className = "not"
}
