// MESSAGE //
document.querySelector(".footer-message-form").addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#footer-form-status").textContent =
        "Successfully Sent the Message! Thank you for Visiting our Website!";
});

const countries = {
   "japan": {
        "name": "Japan",
        "image": "Asset/japan.svg",
        "caption": "“Konnichiwa” (こんにちは) means Hello in Japanese.",
        "tagline": "An island of vibrant cities and dramatic mountain landscapes.",
        "capital": "Tokyo",
        "eyebrow": "A CLOSER LOOK OF JAPAN",
        "about": "Japan is an island country in East Asia, located in the northwest Pacific Ocean. It is known for its rich culture, advanced technology, and beautiful landscapes. Japan has a population of approximately 125 million people and is famous for its traditional arts, cuisine, and historical landmarks.",
        "nationality": "Japanese",
        "language": "nihongo (日本語) is the official language of Japan.",
        "details": "An island country in East Asia.",
        "pic_language": "language/japan.jpg",
        "population": "population/The_Three_Unifiers_of_Japan.jpg",
        "population_count": "125,960,000",
        "geography": "Geography/Satellite_View_of_Japan_1999.jpg",
    },
    "malaysia": {
        "name": "Malaysia",
        "image": "Asset/Malaysia.webp",
        "caption": "Malaysia is a Southeast Asian country known for its diverse culture and beautiful landscapes.",
        "tagline": "A country of vibrant cities, tropical rainforests, and stunning islands.",
        "capital": "Kuala Lumpur",
        "eyebrow": "A CLOSER LOOK OF MALAYSIA",
        "about": "Malaysia is a Southeast Asian country located partly on a peninsula of the Asian mainland and partly on the northern third of the island of Borneo. It is known for its diverse culture, tropical rainforests, and beautiful islands. Malaysia has a population of approximately 32 million people and is famous for its cuisine, festivals, and natural attractions.",
        "nationality": "Malaysian",
        "language": "Malay (Bahasa Malaysia) is the official language of Malaysia.",
        "details": "A Southeast Asian country located partly on a peninsula of the Asian mainland and partly on the northern third of the island of Borneo.",
        "pic_language": "language/malay.jpg",
        "population": "population/malay.webp",
        "population_count": "32,365,999",
        "geography": "Geography/malay.jpg",
    },
    "america": {
        "name": "America",
        "image": "Asset/usa.svg",
        "caption": "“Hello” is a common greeting in the United States.",
        "tagline": "A nation of diverse cultures, iconic landmarks, and innovation.",
        "capital": "Washington, D.C.",
        "eyebrow": "A CLOSER LOOK OF AMERICA",
        "about": "The United States of America is a country in North America consisting of 50 states. It is known for its cultural diversity, technological advancement, and global influence. The country is home to approximately 340 million people.",
        "nationality": "American",
        "language": "English is the most widely spoken language in the United States.",
        "details": "A country located in North America.",
        "pic_language": "language/usa.webp",
        "population": "population/usa.png",
        "population_count": "340,000,000",
        "geography": "Geography/usa.jpg",
    },

    "france": {
        "name": "France",
        "image": "Asset/france.svg",
        "caption": "“Bonjour” means Hello in French.",
        "tagline": "A country famed for art, culture, and historic landmarks.",
        "capital": "Paris",
        "eyebrow": "A CLOSER LOOK OF FRANCE",
        "about": "France is a country in Western Europe known for its rich history, cuisine, fashion, and architecture. It is one of the world's most visited destinations.",
        "nationality": "French",
        "language": "French is the official language of France.",
        "details": "A country located in Western Europe.",
        "pic_language": "language/fra.jpg",
        "population": "population/fra.webp",
        "population_count": "68,000,000",
        "geography": "Geography/fra.jpg",
    },

    "italy": {
        "name": "Italy",
        "image": "Asset/italy.svg",
        "caption": "“Ciao” means Hello in Italian.",
        "tagline": "A land of timeless history, art, and delicious cuisine.",
        "capital": "Rome",
        "eyebrow": "A CLOSER LOOK OF ITALY",
        "about": "Italy is a Southern European country known for its Roman history, Renaissance art, and world-famous cuisine. It is home to many UNESCO World Heritage Sites.",
        "nationality": "Italian",
        "language": "Italian is the official language of Italy.",
        "details": "A country located in Southern Europe.",
        "pic_language": "language/ita.jpg",
        "population": "population/ita.webp",
        "population_count": "59,000,000",
        "geography": "Geography/ita.webp",
    },

    "thailand": {
        "name": "Thailand",
        "image": "Asset/thailand.svg",
        "caption": "“Sawasdee” (สวัสดี) means Hello in Thai.",
        "tagline": "A tropical paradise rich in culture and tradition.",
        "capital": "Bangkok",
        "eyebrow": "A CLOSER LOOK OF THAILAND",
        "about": "Thailand is a Southeast Asian country known for its beaches, temples, cuisine, and friendly people. It is one of the most popular tourist destinations in Asia.",
        "nationality": "Thai",
        "language": "Thai is the official language of Thailand.",
        "details": "A Southeast Asian country known for its tropical climate and culture.",
        "pic_language": "language/thai.svg",
        "population": "population/tahi.svg",
        "population_count": "71,800,000",
        "geography": "Geography/thai.png",
    },

    "taiwan": {
        "name": "Taiwan",
        "image": "Asset/taiwan.svg",
        "caption": "“Nǐ hǎo” (你好) means Hello in Mandarin Chinese.",
        "tagline": "An island blending modern innovation and tradition.",
        "capital": "Taipei",
        "eyebrow": "A CLOSER LOOK OF TAIWAN",
        "about": "Taiwan is an island in East Asia known for its vibrant cities, advanced technology industry, and beautiful mountain landscapes.",
        "nationality": "Taiwanese",
        "language": "Mandarin Chinese is the official language of Taiwan.",
        "details": "An island located in East Asia.",
        "pic_language": "language/taiwan.svg",
        "population": "population/taiwan.svg",
        "population_count": "23,500,000",
        "geography": "Geography/taiwan.png",
    },

    "korea": {
        "name": "Korea",
        "image": "Asset/korea.svg",
        "caption": "“Annyeonghaseyo” (안녕하세요) means Hello in Korean.",
        "tagline": "A country where tradition meets technology.",
        "capital": "Seoul",
        "eyebrow": "A CLOSER LOOK OF KOREA",
        "about": "South Korea is an East Asian country known for its technological innovation, entertainment industry, and rich cultural heritage.",
        "nationality": "Korean",
        "language": "Korean is the official language of South Korea.",
        "details": "A country located on the Korean Peninsula.",
        "pic_language": "language/korea.svg",
        "population": "population/korea.svg",
        "population_count": "51,700,000",
        "geography": "Geography/korea.svg",
    },

    "philippines": {
        "name": "Philippines",
        "image": "Asset/philippines.svg",
        "caption": "“Kamusta” means Hello in Filipino.",
        "tagline": "An archipelago of beautiful islands and diverse cultures.",
        "capital": "Manila",
        "eyebrow": "A CLOSER LOOK OF THE PHILIPPINES",
        "about": "The Philippines is a Southeast Asian archipelago consisting of more than 7,000 islands. It is known for its rich culture, natural beauty, and warm hospitality.",
        "nationality": "Filipino",
        "language": "Filipino and English are the official languages of the Philippines.",
        "details": "An archipelagic country in Southeast Asia.",
        "pic_language": "language/phil.png",
        "population": "population/phil.svg",
        "population_count": "117,000,000",
        "geography": "Geography/phil.jpg",
    },

    "united kingdom": {
        "name": "United Kingdom",
        "image": "Asset/uk.svg",
        "caption": "“Hello” is the most common greeting in the United Kingdom.",
        "tagline": "A historic nation with global cultural influence.",
        "capital": "London",
        "eyebrow": "A CLOSER LOOK OF THE UNITED KINGDOM",
        "about": "The United Kingdom is a sovereign country made up of England, Scotland, Wales, and Northern Ireland. It is known for its history, culture, and contributions to science and literature.",
        "nationality": "British",
        "language": "English is the primary language of the United Kingdom.",
        "details": "A sovereign country in Northwestern Europe.",
        "pic_language": "language/uk.jpg",
        "population": "population/uk.webp",
        "population_count": "68,000,000",
        "geography": "Geography/uk.jpg",
    }

};

function searchCountry() {
    let query = document.getElementById("searchInput").value.toLowerCase().trim();
    let resultBox = document.getElementById("resultBox");
    resultBox.style.display = "block";



    if (countries[query]) {
        let data = countries[query];
        resultBox.innerHTML = `
                    <div class="content" id="country-results">
                        <h2 class="countryname" id="country-name"> ${data.name} </h2>
                        <p id="country-tagline"> ${data.tagline} </p>
                            <img class="countryimg" id="country-flag" src=${data.image} alt="">
                        <p id="flag-caption"> ${data.caption} </p>
                    </div>
                    <div class="about-panel" id="about">
                        <div class="about-intro" aria-live="polite">
                            <p class="eyebrow"> ${data.eyebrow} </p>
                            <h2> About <span id="about-country-name"> ${data.name} </span></h2>
                            <p id="country-about"> ${data.about} </p>
                        </div>
                        <div class="fact-grid">
                            <article class="fact-card">
                                <img id="geography-image" src=${data.geography} alt="Scenery in ${data.name}">
                                <div class="fact-copy">
                                    <p class="fact-number">01 / PLACE</p>
                                    <h3>Geography</h3>
                                    <p id="geography-text">${data.tagline}</p>
                                </div>
                            </article>
                            <article class="fact-card">
                                <img id="population-image" src=${data.population} alt="People in ${data.name}">
                                <div class="fact-copy">
                                    <p class="fact-number">02 / PEOPLE</p>
                                    <h3>Population</h3>
                                    <p id="population-text">About ${data.population_count} people call ${data.nationality} home.</p>
                                </div>
                            </article>
                            <article class="fact-card">
                                <img id="language-image" src=${data.pic_language} alt="Language and culture in ${data.name}">
                                <div class="fact-copy">
                                    <p class="fact-number">03 / WORDS</p>
                                    <h3>Language</h3>
                                    <p id="language-text">${data.language}</p>
                                </div>
                            </article>
                        </div>
                    </div>
                <p class="data-note"> Population figures are approximate. Country details are provided as a quick introduction. </p>
                `;
    } else {
        resultBox.innerHTML = `<p style="color:red;">No results found for "<b>${query}</b>". Only Philippines and Japan are available in the system.</p>`;
    }
}