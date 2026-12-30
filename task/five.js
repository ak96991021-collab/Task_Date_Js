let eventInp = document.querySelector('#event');
let dateInp = document.querySelector('#date');

let fullDateInp = document.querySelector('#fullDate');
let eventShowInp = document.querySelector('#eventShow');

let daySpan = document.querySelector('#daySpan');
let hourSpan = document.querySelector('#hourSpan');
let minSpan = document.querySelector('#minSpan');
let secSpan = document.querySelector('#secSpan');

let timer;

function check() {
    if (eventInp.value.trim() == '' || dateInp.value == '') {
        alert('Ap Pehle Input Fill Karo');
        return
    } else {
        let userDate = new Date(dateInp.value);
        fullDateInp.textContent = `${userDate.getDate()} - ${userDate.getMonth() + 1} - ${userDate.getFullYear()}`;
        eventShowInp.textContent = eventInp.value;

        function eve() {
            clearInterval(timer);
            timer = setInterval(function () {
                let currentTime = new Date();

                let diff = (userDate.getTime() - currentTime.getTime());
                let day = Math.floor(diff / (1000 * 60 * 60 * 24));
                let hour = Math.floor(diff / (1000 * 60 * 60) % 24);
                let min = Math.floor(diff / (1000 * 60) % 60);
                let sec = Math.floor((diff / 1000) % 60);

                if (userDate.getTime() > currentTime.getTime()) {
                    daySpan.textContent = day;
                    hourSpan.textContent = hour;
                    minSpan.textContent = min;
                    secSpan.textContent = sec;
                } else if (userDate.getTime() == currentTime.getTime()) {
                    alert('Event Time Completed!');
                    return
                }
                else {

                    fullDateInp.textContent = `${userDate.getDate()} - ${userDate.getMonth() + 1} - ${userDate.getFullYear() + 1}`;

                    let newYear = (userDate.getFullYear() + 1);
                    let newMonth = (userDate.getMonth() + 1);
                    let newDate = (userDate.getDate());
                    let newDateFor = `${newYear}-${newMonth}-${newDate}`;
                    let newDateForSee = new Date(newDateFor);

                    let diff = (newDateForSee.getTime() - currentTime.getTime());
                    let day = Math.floor(diff / (1000 * 60 * 60 * 24));
                    let hour = Math.floor(diff / (1000 * 60 * 60) % 24);
                    let min = Math.floor(diff / (1000 * 60) % 60);
                    let sec = Math.floor((diff / 1000) % 60);

                    daySpan.textContent = day;
                    hourSpan.textContent = hour;
                    minSpan.textContent = min;
                    secSpan.textContent = sec;

                    if (diff <= 0) {
                        alert('Event Time Completed!');
                        clearInterval(timer);
                        return
                    }

                }


            }, 1000);
        }
        eve();

    }
}