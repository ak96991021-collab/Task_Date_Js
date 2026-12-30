let nameInp = document.querySelector('#name');
let dateInp = document.querySelector('#date');
let add = document.querySelector('#add');
let container = document.querySelector('#container');

let subscriptions = [];

add.addEventListener('click', function () {

    if (nameInp.value == '' || dateInp.value == '') {
        alert('Please enter all values');
        return;
    }

    let obj = {
        name: nameInp.value,
        date: dateInp.value
    };

    subscriptions.push(obj);

    nameInp.value = '';
    dateInp.value = '';

    showData();
});


function showData() {

    container.innerHTML = '';

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let newArray = subscriptions.map(function (item) {

        let expiry = new Date(item.date);
        let diff = expiry - today;

        let days = Math.ceil(diff / (1000 * 60 * 60 * 24));

        return {
            name: item.name,
            date: item.date,
            days: days
        };
    });


    let sorted = newArray.sort(function (a, b) {
        return a.days - b.days;
    });


    let expired = sorted.filter(function (item) {
        return item.days < 0;
    });


    sorted.forEach(function (item) {

        let box = document.createElement('div');

        box.classList.add('box');

        if (item.days < 0) {

            box.classList.add('expired');

            box.innerHTML = `
                <h3>${item.name}</h3>
                <p>Expired!</p>
            `;

        } else if (item.days <= 7) {

            box.classList.add('warning');

            box.innerHTML = `
                <h3>${item.name}</h3>
                <p>Only ${item.days} days remaining!</p>
                <p>Warning: Expiring Soon</p>
            `;

        } else {

            box.innerHTML = `
                <h3>${item.name}</h3>
                <p>${item.days} days remaining</p>
            `;
        }

        container.append(box);

    });

}