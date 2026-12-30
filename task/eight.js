
let karachiTime = document.querySelector('#karachiTime');
let londonTime = document.querySelector('#londonTime');
let newyorkTime = document.querySelector('#newyorkTime');
let tokyoTime = document.querySelector('#tokyoTime');
let turkeyTime = document.querySelector('#turkeyTime');

let karachiDate = document.querySelector('#karachiDate');
let londonDate = document.querySelector('#londonDate');
let newyorkDate = document.querySelector('#newyorkDate');
let tokyoDate = document.querySelector('#tokyoDate');
let turkeyDate = document.querySelector('#turkeyDate');

function clock() {
    let now = new Date();

    karachiTime.textContent = now.toLocaleTimeString('en-us', {
        timeZone: 'Asia/Karachi'
    })
    karachiDate.textContent = now.toLocaleDateString('en-us', {
        timeZone: 'Asia/Karachi'
    })

    karachiTime.textContent = now.toLocaleTimeString('en-us', {
        timeZone: 'Europe/London'
    })
    londonDate.textContent = now.toLocaleDateString('en-us', {
        timeZone: 'Europe/London'
    })

    newyorkTime.textContent = now.toLocaleTimeString('en-us', {
        timeZone: 'America/New_York'
    })
    newyorkDate.textContent = now.toLocaleDateString('en-us', {
        timeZone: 'America/New_York'
    })

    tokyoTime.textContent = now.toLocaleTimeString('en-us', {
        timeZone: 'Asia/Tokyo'
    })
    tokyoDate.textContent = now.toLocaleDateString('en-us', {
        timeZone: 'Asia/Tokyo'
    })
    turkeyTime.textContent = now.toLocaleTimeString('en-us', {
        timeZone: 'Asia/Istanbul'
    })
    turkeyDate.textContent = now.toLocaleDateString('en-us', {
        timeZone: 'Asia/Istanbul'
    })
}

setInterval(clock, 1000)