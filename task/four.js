let daySpan = document.getElementById('day');
let weakSpan = document.getElementById('weak');
let rmDaySpan = document.getElementById('rmDay');

let start = document.querySelector('#start');
let end = document.querySelector('#end');


function check() {
    if (start.value == '' || end.value == '') {
        alert("Fill Karo Pehle");
        return
    }
    else {
        let starting = new Date(start.value);
        let ending = new Date(end.value);
        if (ending.getTime() < starting.getTime()) {
            alert("Starting ko end ... End ko Starting Galat Sentence");
            return
        } else {
            let dayCal = (ending.getTime() - starting.getTime()) / (1000 * 60 * 60 * 24);
            daySpan.textContent = dayCal;

            let weak = Math.floor((ending.getTime() - starting.getTime()) / (1000 * 60 * 60 * 24 * 7));
            weakSpan.textContent = weak;
            

            let remDay = Math.floor(((ending.getTime() - starting.getTime()) % (1000 * 60 * 60 * 24 * 7)) / (1000 * 60 * 60 * 24));
            rmDaySpan.textContent = remDay;

        }


    }

}