let date = document.querySelector('#date');
let result = document.querySelector('#result');
let timer;

function start() {

    if (date.value == '') {
        alert('Enter Birthday Date');
        return;
    }
    let birthday = new Date(date.value);
    let current = new Date();
    birthday.setFullYear(current.getFullYear());
    if (birthday < current) {
        birthday.setFullYear(birthday.getFullYear() + 1);
    }

    function startr() {
        clearInterval(timer);
        timer = setInterval(function () {
            let currentDate = new Date();
            let diff = birthday.getTime() - currentDate.getTime();
            let days = Math.floor(diff / (1000 * 60 * 60 * 24));
            let hours = Math.floor(diff / (1000 * 60 * 60) % 24);
            let minutes = Math.floor(diff / (1000 * 60) % 60);
            let seconds = Math.floor(diff / 1000 % 60);
            result.innerText =
                `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;
        }, 1000);
    }
    startr()
}
