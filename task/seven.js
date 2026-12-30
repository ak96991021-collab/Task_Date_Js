
let dateInp = document.querySelector('#date');
let timeInp = document.querySelector('#time');
let hoursInp = document.querySelector('#hours');

let ending = document.querySelector('#ending');
let statusSpan = document.querySelector('#status');

function check() {

    let start = new Date(dateInp.value + 'T' + timeInp.value);




    function update() {
        let end = new Date(start);
        end.setHours(end.getHours() + Number(hoursInp.value));
        ending.innerText = end.toLocaleTimeString();

        let now = new Date();

        if (now < start) {
            statusSpan.innerText = 'Upcoming';
        }

        else if (now >= start && now < end) {
            statusSpan.innerText = 'Ongoing';
        }

        else {
            statusSpan.innerText = 'Completed';
        }
    }

    update();

    setInterval(update, 1000);
}
