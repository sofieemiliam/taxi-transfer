//hamburgare
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');

// Växla klassen "active" på menyn när hamburgermenyn klickas
hamburger.addEventListener('click', () => {
    menu.classList.toggle('active');
});


document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM är laddad!");

    // Stänger alla boxar när sidan laddas
    document.querySelectorAll('.expanded-content').forEach(function(content) {
        console.log("Döljer boxen:", content);
        content.style.display = "none";  // Döljer alla boxar vid sidan laddning
    });
});

function toggleBox(id, buttonId) {
    var expandedContent = document.getElementById(id); // Hämta specifikt den valda boxen
    var buttons = document.querySelectorAll('.expandable'); // Hämta alla knappar som kan expandera

    // Ta bort "active-button" från alla knappar
    buttons.forEach(function(button) {
        button.classList.remove('active-button');
    });

    // Lägg till "active-button" på den knappen som klickades
    var activeButton = document.getElementById(buttonId);
    if (activeButton) {
        activeButton.classList.add('active-button');
    }

    // Stäng alla andra expanderade sektioner
    document.querySelectorAll('.expanded-content').forEach(function(otherContent) {
        otherContent.style.display = 'none'; // Döljer alla andra sektioner
    });

    // Om den valda sektionen inte redan är öppen, visa den
    if (expandedContent.style.display === 'none' || !expandedContent.style.display) {
        expandedContent.style.display = 'block'; // Visa den valda sektionen
    } else {
        expandedContent.style.display = 'none'; // Döljer den om den är öppen
    }
}


// Koppla knappar till respektive funktion
var buttonMappings = {
    'square3': 'booking-info',
    'square4': 'avboka-resa',
    'square5': 'boka-anpassad',
    'square6': 'bokade-resor'
};

Object.keys(buttonMappings).forEach(function(buttonId) {
    var button = document.getElementById(buttonId);
    if (button) {
        button.classList.add('expandable');
        button.addEventListener('click', function() {
            toggleBox(buttonMappings[buttonId], buttonId);
        });
    }
});

// Funktion för att stänga en expanderad sektion
function closeBox(boxId) {
    var box = document.getElementById(boxId);  // Hämta boxen med id
    if (box) {
        box.style.display = 'none';  // Döljer boxen genom att sätta display till 'none'
    } else {
        console.log("Boxen med id " + boxId + " kunde inte hittas.");
    }
}

//visa bokade resor
let logbookButton = document.getElementsByClassName('logbooks')[0];

function visaBokadeResor() {
    var fardtjanstnummer = document.getElementById('fardtjanstnummer').value;
    if (fardtjanstnummer.length === 8 && /^[0-9]+$/.test(fardtjanstnummer)) {
        document.getElementById('information-box').style.display = 'block';

        if (fardtjanstnummer === "12345678") {
            document.getElementById('information-content').textContent =
                'Du har tre bokade resor.';
        } else {
            document.getElementById('information-content').textContent =
                'Det finns inga bokade resor för nummer: ' + fardtjanstnummer;
        }
    } else {
        alert('Vänligen ange ett giltigt färdtjänstnummer (8 siffror).');
    }
}

if (logbookButton) {
    logbookButton.addEventListener('click', visaBokadeResor);

    document.getElementById('fardtjanstnummer').addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            visaBokadeResor();
        }
    });
}





// Sökfunktion
function searchBox() {
    var search = document.getElementById('search').value;
    var resultDiv = document.getElementById('search-result');

    if (search.trim() !== '') {
        if (search === '12345678') {
            resultDiv.innerHTML = '';
        } else if (search === '23456789') {
            resultDiv.innerHTML = '';
        } else {
            resultDiv.innerHTML = 'Inget resultat hittades .';
        }
    } else {
        resultDiv.innerHTML = 'Ange sökord..';
    }
}
//event listener för Enter-tangenten
document.getElementById('search').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') { 
        searchBox();  // 
    }
});

// Sökfunktion hamburgare
function searchBox() {
    var search = document.getElementById('search-burger').value;
    var resultDiv = document.getElementById('search-resultet');

    if (search.trim() !== '') {
        if (search === '12345678') {
            resultDiv.innerHTML = '';
        } else if (search === '23456789') {
            resultDiv.innerHTML = '';
        } else {
            resultDiv.innerHTML = 'Inget resultat hittades .';
        }
    } else {
        resultDiv.innerHTML = 'Ange sökord..';
    }
}


let selectedDate;

// Hämta datum
document.querySelectorAll('.date-picker').forEach(datePicker => {
    datePicker.addEventListener('change', function() {
        selectedDate = this.value; // Uppdaterar selectedDate
        document.querySelector('.output').textContent = `Du valde: ${selectedDate}`;
    });
});

// Hämta tid 1
const timePicker1 = document.getElementById('time-picker1');
timePicker1.addEventListener('change', () => {
    const selectedTime1 = timePicker1.value;
    document.querySelector('.output').textContent = `Du valde: ${selectedDate} och tid: ${selectedTime1}`;
});

// Hämta tid 2
const timePicker2 = document.getElementById('time-picker2');
timePicker2.addEventListener('change', () => {
    const selectedTime2 = timePicker2.value;
    document.querySelector('.output').textContent = `Du valde: ${selectedDate} och tid: ${selectedTime2}`;
});

// Hämta tid 3
const timePicker3 = document.getElementById('time-picker3');
timePicker3.addEventListener('change', () => {
    const selectedTime3 = timePicker3.value;
    document.querySelector('.output').textContent = `Du valde: ${selectedDate} och tid: ${selectedTime3}`;
});


//boka-knapp återkommande

let bookButton = document.getElementsByClassName('book-button')[0]; // Hämtar första elementet med klassen 'logbooks'
if (bookButton) {
    bookButton.addEventListener('click', function() {
        var fardtjanst = document.getElementById('fardtjanst').value;  // Hämtar användarens inmatade färdtjänstnummer
        if (fardtjanst.length === 8 && /^[0-9]+$/.test(fardtjanst)) {  // Kontrollerar att numret är 8 siffror långt
            document.getElementById('confirm').style.display = 'block';  // Visar information-boxen
            document.getElementById('bokat').textContent =
                'Din resa är nu bokad för Färdtjänstnummer: ' + fardtjanst  ;  // Sätter meddelandet i boxen
        } else {
            alert('Vänligen ange ett giltigt färdtjänstnummer (8 siffror).');  // Visar varning om numret inte är korrekt
        }
    });
}


//avboka-knapp
let avbokaButton = document.getElementsByClassName('avboka-button')[0]; // Hämtar försts elementet
if (avbokaButton) {
    avbokaButton.addEventListener('click', function() {
        var avbokaFardtjanst = document.getElementById('avbokaFardtjanst').value;  // Hämtar användarens inmatade färdtjänstnummer
        if (avbokaFardtjanst.length === 8 && /^[0-9]+$/.test(avbokaFardtjanst)) {  // Kontrollerar att numret är 8 siffror långt
            document.getElementById('cancel').style.display = 'block';  // Visar information-boxen
            document.getElementById('avbokat').textContent =
                'Din resa är nu avbokad för Färdtjänstnummer: ' +  avbokaFardtjanst ;  // Sätter meddelandet i boxen
        } else {
            alert('Vänligen ange ett giltigt färdtjänstnummer (8 siffror).');  // Visar varning om numret inte är korrekt
        }
    });
}

//boka anpassad

let anpassadButton = document.getElementsByClassName('anpassad-button')[0]; // Hämtar första elementet med klassen 'logbooks'
if (anpassadButton) {
    anpassadButton.addEventListener('click', function() {
        var anpassadFardtjanst = document.getElementById('anpassadFardtjanst').value;  // Hämtar användarens inmatade färdtjänstnummer
        if (anpassadFardtjanst.length === 8 && /^[0-9]+$/.test(anpassadFardtjanst)) {  // Kontrollerar att numret är 8 siffror långt
            document.getElementById('anpassad').style.display = 'block';  // Visar information-boxen
            document.getElementById('obokat').textContent =
                'Din resa är nu bokad för Färdtjänstnummer: ' + anpassadFardtjanst  ;  // Sätter meddelandet i boxen
        } else {
            alert('Vänligen ange ett giltigt färdtjänstnummer (8 siffror).');  // Visar varning om numret inte är korrekt
        }
    });
}




