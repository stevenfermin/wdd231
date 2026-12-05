import { getClinics } from "./clinics.mjs";

const navBtn = document.querySelector("#display");
const mobileNav = document.querySelector("#mobile")

if (navBtn && mobileNav) {
        navBtn.addEventListener("click", () => {
        mobileNav.classList.toggle("open");
    })
}


const allNavLinks = document.querySelectorAll(".link a");

const currentPage = window.location.href.split("/").pop() || "index.html";

allNavLinks.forEach(links => {
    if (links.getAttribute("href") === currentPage){
        
        links.parentElement.classList.add("current");
    }
});

const lastModified = document.getElementById("lastModified");
const sign = document.getElementById("signature");

let date = new Date();
if (sign) sign.innerHTML = `&copy;${date.getFullYear()}🌄Cesar Steven Fermin🌄 Dominican Republic`;
if (lastModified) lastModified.innerHTML = document.lastModified;

/**THANK YOU HTML**/
const getURL = window.location.search;
const getInfo = new URLSearchParams(getURL);

const fullName = getInfo.get("fullName");
const phone = getInfo.get("phone");

const apptInfo = document.querySelector("#appt-info")

if (apptInfo) {
    apptInfo.innerHTML = `
    <section class="thanks">
    <h2>Hello! ${fullName}</h2>
    <span>We will being contacting you at your phone number: <strong>${phone}</strong> withing 24-48 hours to set the appointment.</span>
    <span>Thanks for choosing us!</span>
    </section>
    `
}

const all = document.querySelector("#all");
const vancouver = document.querySelector("#vancouver");
const oregon = document.querySelector("#oregon");
const Massachusetts = document.querySelector("#massachusetts");
const utah = document.querySelector("#utah");

const divLocations = document.querySelector("#cards");
const clinics = 'data/clinics.json';

const dialog = document.querySelector("#locationDial");

let allClinic = [];

if (divLocations) {
    async function fillClinics() {
        const clinicArray = await getClinics(clinics)
        allClinic = clinicArray;
        displayLocations(allClinic);
    }

    fillClinics();
    
}

if (vancouver){
    vancouver.addEventListener("click", () => {
    displayLocations(allClinic.filter(van => van.region === "Vancouver"))
})

}

if (oregon){
    oregon.addEventListener("click", () => {
        displayLocations(allClinic.filter(van => van.region === "Oregon"))
    })
}

if (Massachusetts){
    Massachusetts.addEventListener("click", () => {
        displayLocations(allClinic.filter(van => van.region === "Massachusetts"))
    })
}

if (utah) {
    utah.addEventListener("click", () => {
        displayLocations(allClinic.filter(van => van.region === "Utah"))
    })
}

if (all) {
    all.addEventListener("click", () => {
        displayLocations(allClinic)
    })

}

const displayLocations = (locations) => {
    divLocations.textContent = "";
    locations.forEach((location) =>{
        const card = document.createElement("section");
        card.classList = "location";

        const name = document.createElement("h2");
        const address = document.createElement("p");
        const daysOpen = document.createElement("ul");
        daysOpen.classList = "days";

        const dialBtn = document.createElement("button");
        dialBtn.classList = "dialBtn";
        dialBtn.id = location.name;
        dialBtn.textContent = "Show more";

        dialBtn.addEventListener("click", () =>{
            displayInfo(location);
        })

        const region = document.createElement("p");

        name.textContent = location.name;
        address.textContent = location.address;

        location.days_opened.forEach((day) =>{
            const openDay = document.createElement("li");

            openDay.textContent = day;

            daysOpen.appendChild(openDay)
        })

        region.textContent = location.region;

        card.appendChild(name)
        card.appendChild(region)
        card.appendChild(daysOpen)
        card.appendChild(dialBtn)

        divLocations.appendChild(card);
    })

}

function displayInfo(info) {
    

    dialog.innerHTML = `
    <div class="dialHead">
        <h2>${info.name}</h2>
        <button id="closeModal" aria-label="close">❌</button>
    </div>
    <div class="dialInfo">
        <span>${info.address}</span>
        <span>Working hours: ${info.open_hours}</span>
        <span>Phone number: ${info.phone_number}</span>
    </div>
    
    `
    dialog.showModal();

    dialog.querySelector("#closeModal").addEventListener("click", () => {
        dialog.close();
    })

}