let month = document.querySelector('#month');
let year = document.querySelector('#year');

let heading = document.querySelector('#heading');
let calendar = document.querySelector('.calendar');

let prev = document.querySelector('#prev');
let next = document.querySelector('#next');

let months = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'
];

let currentDate = new Date();

for (let i = 0; i < 12; i++) {
    month.innerHTML += `<option value="${i}">${months[i]}</option>`;
}

for (let i = currentDate.getFullYear() - 10; i <= currentDate.getFullYear() + 10; i++) {
    year.innerHTML += `<option value="${i}">${i}</option>`;
}

month.value = currentDate.getMonth();
year.value = currentDate.getFullYear();


function showCalendar() {

    let m = Number(month.value);
    let y = Number(year.value);

    heading.innerText = months[m] + ' ' + y;

    calendar.innerHTML = `
        <div>Sun</div>
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>
    `;

    let firstDay = new Date(y, m, 1).getDay();

    let totalDays = new Date(y, m + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        calendar.innerHTML += `<div></div>`;
    }

    for (let i = 1; i <= totalDays; i++) {

        let box = document.createElement('div');

        box.innerText = i;

        if (
            i == currentDate.getDate() &&
            m == currentDate.getMonth() &&
            y == currentDate.getFullYear()
        ) {
            box.classList.add('today');
        }

        calendar.append(box);
    }
}


month.addEventListener('change', showCalendar);
year.addEventListener('change', showCalendar);


prev.addEventListener('click', function () {

    month.value--;

    if (month.value < 0) {
        month.value = 11;
        year.value--;
    }

    showCalendar();
});


next.addEventListener('click', function () {

    month.value++;

    if (month.value > 11) {
        month.value = 0;
        year.value++;
    }

    showCalendar();
});


showCalendar();