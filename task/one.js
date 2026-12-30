let spanTime = document.querySelector('span');

setInterval(function () {
    let hoursTime = new Date().getHours();
    let minutesTime = new Date().getMinutes();
    let secondsTime = new Date().getSeconds();

    let newhour = hoursTime < 10 ? `0${hoursTime}` : `${hoursTime}`;
    let newmin = minutesTime < 10 ? `0${minutesTime}` : `${minutesTime}`;
    let newsec = secondsTime < 10 ? `0${secondsTime}` : `${secondsTime}`;

    if (hoursTime > 12) {
        spanTime.textContent = `${newhour - 12}:${newmin}:${newsec} PM`;
    } else {
        spanTime.textContent = `${newhour}:${newmin}:${newsec} AM`;
    }

}, 1000);


