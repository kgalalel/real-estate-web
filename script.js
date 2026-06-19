
// PROPERTY TYPE BUTTONS


const buyBtn = document.getElementById("buyBtn");
const rentBtn = document.getElementById("rentBtn");
const sellBtn = document.getElementById("sellBtn");
const agentsBtn = document.getElementById("agentsBtn");

const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");

let selectedType = "buy";
let currentPrices = [];


// PRICE DROPDOWNS


function populatePrices(type) {

    minPrice.innerHTML =
        '<option selected disabled>Min Price</option>';

    maxPrice.innerHTML =
        '<option selected disabled>Max Price</option>';

    if (type === "buy") {

        currentPrices = [
            "R250 000",
            "R500 000",
            "R750 000",
            "R1 000 000",
            "R1 500 000",
            "R2 000 000",
            "R3 000 000",
            "R5 000 000",
            "R10 000 000+"
        ];

    } else {

        currentPrices = [
            "R3 000",
            "R5 000",
            "R7 500",
            "R10 000",
            "R15 000",
            "R20 000",
            "R30 000",
            "R50 000+"
        ];

    }

    currentPrices.forEach(price => {

        minPrice.add(
            new Option(price, price)
        );

        maxPrice.add(
            new Option(price, price)
        );

    });

}


// BUY BUTTON


if (buyBtn) {

    buyBtn.addEventListener("click", () => {

        selectedType = "buy";

        buyBtn.classList.add("active");
        rentBtn.classList.remove("active");

        populatePrices("buy");

    });

}


// RENT BUTTON


if (rentBtn) {

    rentBtn.addEventListener("click", () => {

        selectedType = "rent";

        rentBtn.classList.add("active");
        buyBtn.classList.remove("active");

        populatePrices("rent");

    });

}


// SELL BUTTON


if (sellBtn) {

    sellBtn.addEventListener("click", () => {

        window.location.href = "sell.html";

    });

}

if (agentsBtn) {

    agentsBtn.addEventListener("click", () => {

        window.location.href = "agents.html";

    });

}


// MIN PRICE RESTRICTION


if (minPrice) {

    minPrice.addEventListener("change", () => {

        const selectedIndex =
            minPrice.selectedIndex - 1;

        maxPrice.innerHTML =
            '<option selected disabled>Max Price</option>';

        for (
            let i = selectedIndex;
            i < currentPrices.length;
            i++
        ) {

            maxPrice.add(
                new Option(
                    currentPrices[i],
                    currentPrices[i]
                )
            );

        }

    });

}


// SEARCH BUTTON


const searchBtn =
    document.getElementById("searchBtn");

if (searchBtn) {

    searchBtn.addEventListener("click", () => {

        window.location.href =
            `listing.html?type=${selectedType}`;

    });

}


// DEFAULT BUY PRICES


if (minPrice && maxPrice) {

    populatePrices("buy");

}


// LISTING PAGE TITLE


const pageTitle =
    document.getElementById("pageTitle");

if (pageTitle) {

    const params =
        new URLSearchParams(
            window.location.search
        );

    const type =
        params.get("type");

    if (type === "rent") {

        pageTitle.textContent =
            "Properties To Rent";

    } else {

        pageTitle.textContent =
            "Properties For Sale";

    }

}

function toggleMenu(){

    const menu = document.querySelector("nav ul");
    menu.classList.toggle("active");

}


const imageInput =
document.getElementById("propertyImages");

const imagePreview =
document.getElementById("imagePreview");

if(imageInput){

    imageInput.addEventListener("change", () => {

        imagePreview.innerHTML = "";

        const files = imageInput.files;

        if(files.length > 25){

            alert(
                "Maximum 25 images allowed."
            );

            imageInput.value = "";

            return;
        }

        Array.from(files).forEach(file => {

            const reader =
            new FileReader();

            reader.onload = function(e){

                const img =
                document.createElement("img");

                img.src = e.target.result;

                imagePreview.appendChild(img);
            };

            reader.readAsDataURL(file);

        });

    });

}


// GOOGLE MAPS API INTEGRATION
// GOOGLE MAPS AUTOCOMPLETE

let map;
let autocomplete;
let selectedLocation = null;
let marker;


window.initMap = function(){

    console.log("Google Maps loaded");


    const southAfrica = {
        lat: -30.5595,
        lng: 22.9375
    };


    map = new google.maps.Map(
        document.getElementById("map"),
        {
            center: southAfrica,
            zoom: 5
        }
    );


    const input = document.getElementById("locationSearch");


    if(!input){
        console.log("Search input missing");
        return;
    }



    // AUTOCOMPLETE

    autocomplete =
    new google.maps.places.Autocomplete(
    input,
    {
        fields:[
            "geometry",
            "formatted_address"
        ],
        componentRestrictions:{
            country:"za"
        }
    }
);


   



    autocomplete.addListener(
        "place_changed",
        function(){


            const place =
            autocomplete.getPlace();



            if(!place.geometry){

                alert(
                "Please select a location suggestion"
                );

                return;

            }



            selectedLocation =
            place.geometry.location;


        }
    );




    // MAP BUTTON


    const mapBtn =
    document.getElementById("mapBtn");



    mapBtn.addEventListener(
        "click",
        function(){


            if(!selectedLocation){


                alert(
                "Search and select a location first"
                );


                return;

            }



            const mapDiv =
            document.getElementById("map");


            mapDiv.style.display="block";



            map.setCenter(
                selectedLocation
            );


            map.setZoom(13);



            if(marker){

                marker.setMap(null);

            }



            marker =
            new google.maps.Marker({

                map:map,

                position:selectedLocation,

                title:"Property Location"

            });



        }
    );


}

function changeImage(img){
    document.getElementById("mainPropertyImage").src = img.src;
}

function calculateMortgage(){

    const price =
    Number(document.getElementById("price").value);

    const deposit =
    Number(document.getElementById("deposit").value);

    const interest =
    Number(document.getElementById("interest").value);

    const years =
    Number(document.getElementById("years").value);



    if(!price || price <= 0){

        alert("Please enter a property price");

        return;

    }



    // Amount borrowed

    const loanAmount = price - deposit;



    // Monthly interest

    const monthlyRate =
    (interest / 100) / 12;



    // Number of payments

    const payments =
    years * 12;



    // Bond repayment formula

    const monthlyPayment =
    loanAmount *
    (
        monthlyRate *
        Math.pow(1 + monthlyRate, payments)
    )
    /
    (
        Math.pow(1 + monthlyRate, payments) - 1
    );



    const totalPayment =
    monthlyPayment * payments;



    document.getElementById("monthly").innerHTML =
    "R " +
    monthlyPayment.toLocaleString(
        "en-ZA",
        {
            minimumFractionDigits:2,
            maximumFractionDigits:2
        }
    );



    document.getElementById("loanAmount").innerHTML =
    "Loan Amount: R " +
    loanAmount.toLocaleString("en-ZA");



    document.getElementById("totalPayment").innerHTML =
    "Total Paid: R " +
    totalPayment.toLocaleString("en-ZA");


}

// ADMIN LOGIN

const adminForm = document.querySelector("form");


if(adminForm && document.body.classList.contains("admin-login-page")){


adminForm.addEventListener("submit", async function(e){


e.preventDefault();



const email =
adminForm.querySelector(
'input[type="email"]'
).value;



const password =
adminForm.querySelector(
'input[type="password"]'
).value;



try{


const response = await fetch(
"http://localhost:3000/admin-login",
{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

email:email,

password:password

})

}

);



const result =
await response.json();



if(result.success){


window.location.href =
"admin-dashboard.html";


}

else{


alert("Invalid admin login");


}



}


catch(error){


console.log(error);

alert(
"Server connection failed"
);


}



});


}

