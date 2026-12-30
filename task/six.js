let start = document.querySelector('#start');
let end = document.querySelector('#end');

let working = document.querySelector('#working');

function check() {
    if (start.value === '' || end.value === '') {
        alert('Fill Karo Pehle!');
        return;
    } else {
        let currentDate = new Date();
        let startingDate = new Date(start.value);
        let endingDate = new Date(end.value);

        let countDay = 0;

        for (let d = new Date(startingDate); d <= endingDate; d.setDate(d.getDate() + 1)) {
            let dayCor = d.getDay()
            if (dayCor !== 0 && dayCor !== 6) {
                countDay++;
            }
        }
working.textContent = countDay;


    }
}