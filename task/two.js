
let userDate = document.getElementById("userDate");
let years = document.getElementById("years");
let months = document.getElementById("months");
let days = document.getElementById("day");

function check() {
    if (userDate.value === "") {
        alert("Fill Date");
        return;
    } else {
        let now = new Date();
        let dobUser = new Date(userDate.value);
        if (now > dobUser) {

            let yearGet = Math.floor((now.getTime() - dobUser.getTime()) / (1000*60*60*24*365.25));
            years.textContent = yearGet;
            let monthGet = Math.floor(((now.getTime() - dobUser.getTime()) % (1000*60*60*24*365.25)) / (1000*60*60*24*30.4375));
            months.textContent = monthGet;
            let dayGet = Math.floor((now.getTime() - dobUser.getTime()) % (1000*60*60*24*34.4375) / (1000*60*60*24));
            days.textContent = dayGet;
            

        } else {
            alert('Future date not accept');
        }


    }
}