// WRITE YOUR JS CODE HERE

// selectors

// main sections with their main links

let todayInSpace = document.getElementById("today-in-space");
let launches = document.getElementById("launches");
let planets = document.getElementById("planets");
let threeLinksArr = Array.from(
  document.getElementById("three-main-links-parent").children,
);
let [todayInSpaceLink, launchesLink, planetsLink] = threeLinksArr;

// today in space element
let mainImage = document.getElementById("apod-image");
let mainDate = document.getElementById("apod-date");
let mainTitle = document.getElementById("apod-title");
let firstSecondaryDate = document.getElementById("apod-date-detail");
let mainParagraph = document.getElementById("apod-explanation");
let secondSecondaryDate = document.getElementById("apod-date-info");
let todaySpinner = document.getElementById("apod-loading");
let dateInp = document.getElementById("apod-date-input");
let dateTitle = document.getElementById("today-in-space-date");

//flight elements
let flightName = document.getElementById("flight-name");
let upcomingMainImg = document.getElementById("upcoming-main-img");
let upcomingDesc = document.getElementById("upcoming-desc");
let firstFlightImage = document.getElementById("first-flight-img");
let firstFlightTitle = document.getElementById("first-flight-title");
let secondFlightImage = document.getElementById("second-flight-img");
let secondFlightTitle = document.getElementById("second-flight-title");
let thirdFlightImage = document.getElementById("third-flight-img");
let thirdFlightTitle = document.getElementById("third-flight-title");

// planets cards
let allPlanetsArr = Array.from(
  document.getElementById("planets-grid").children,
);

// planets box
let planetImg = document.getElementById("planet-detail-image");
let planetName = document.getElementById("planet-detail-name");
let planetDesc = document.getElementById("planet-detail-description");
let planetDistance = document.getElementById("planet-distance");
let planetRadius = document.getElementById("planet-radius");
let planetMass = document.getElementById("planet-mass");
let planetDensity = document.getElementById("planet-density");
let planetOrbital = document.getElementById("planet-orbital-period");
let planetRotate = document.getElementById("planet-rotation");
let planetMoons = document.getElementById("planet-moons");
let planetGravity = document.getElementById("planet-gravity");
let planetVolume = document.getElementById("planet-volume");
let planetFactsArr = Array.from(
  document.getElementById("planet-facts").children,
);
let [factOne, factTwo, factThree, factFour] = planetFactsArr;
let planetPerihelion = document.getElementById("planet-perihelion");
let planetAphelion = document.getElementById("planet-aphelion");
let planetEccentricity = document.getElementById("planet-eccentricity");
let planetInclination = document.getElementById("planet-inclination");
let planetAxialTilt = document.getElementById("planet-axial-tilt");
let planetTemp = document.getElementById("planet-temp");
let planetEscape = document.getElementById("planet-escape");

function getTodayDate() {
  let stringDate = [];
  let todayDate = new Date();
  todayDate = todayDate.toDateString().split(" ");
  for (const key in todayDate) {
    if (key !== "0") {
      stringDate.push(todayDate[key]);
    }
  }
  stringDate = stringDate.join(", ");

  dateTitle.textContent = stringDate;
}
let lastLink = todayInSpaceLink;
threeLinksArr.forEach((ele) => {
  ele.addEventListener("click", function clickOnLinks() {
    if (
      !ele.classList.contains("bg-blue-500/10") &&
      !ele.classList.contains("text-blue-400")
    ) {
      ele.classList.add("bg-blue-500/10");
      ele.classList.add("text-blue-400");
      ele.classList.remove("text-slate-300");
      ele.classList.remove("hover:bg-slate-800");
      lastLink.classList.remove("bg-blue-500/10");
      lastLink.classList.remove("text-blue-400");
      lastLink.classList.add("text-slate-300");
      lastLink.classList.add("hover:bg-slate-800");

      lastLink = ele;
    }
    if (ele.id === "today-in-space-link") {
      todayInSpace.classList.remove("hidden");
      launches.classList.add("hidden");
      planets.classList.add("hidden");
    } else if (ele.id === "launches-link") {
      todayInSpace.classList.add("hidden");
      launches.classList.remove("hidden");
      planets.classList.add("hidden");
    } else if (ele.id === "planets-link") {
      todayInSpace.classList.add("hidden");
      launches.classList.add("hidden");
      planets.classList.remove("hidden");
    }
  });
});

function todayInSpaceInjection() {
  fetch(
    "https://api.nasa.gov/planetary/apod?api_key=pXBWMaB1uqoUkIUr8EBXA8ypOGvsvXYgMwCUICEe",
  )
    .then((res) => {
      if (res.ok) {
        return res.json();
      }
    })
    .then((res) => {
      mainImage.classList.remove("hidden");
      todaySpinner.classList.add("hidden");
      mainImage.src = res.url;
      mainDate.textContent = `Astronomy Picture of the Day - ${res.date}`;
      mainTitle.textContent = res.title;
      firstSecondaryDate.innerHTML = `<i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true" focusable="false" data-prefix="far" data-icon="calendar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M152 24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H64C28.7 64 0 92.7 0 128v16 48V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V192 144 128c0-35.3-28.7-64-64-64H344V24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H152V24zM48 192H400V448c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V192z"></path></svg></i> ${res.date}`;
      mainParagraph.textContent = res.explanation;
      secondSecondaryDate.textContent = res.date;
    });
}

allPlanetsArr.forEach((ele) => {
  ele.addEventListener("click", function showPlanetInfo() {
    let HTMLPlanet = ele.querySelector("img").alt;
    fetch("https://solar-system-opendata-proxy.vercel.app/api/planets")
      .then((res) => res.json())
      .then((res) => {
        res.bodies.forEach((planet) => {
          if (planet.id === HTMLPlanet.toLowerCase()) {
            planetImg.src = planet.image;
            planetName.textContent = planet.englishName;
            planetDesc.textContent = planet.description;
            planetDistance.textContent = `${(planet.semimajorAxis / 1000000).toFixed(1)}M km`;
            planetRadius.textContent = `${planet.meanRadius} km`;
            planetMass.textContent = `${planet.mass.massValue} x 10^${planet.mass.massExponent} kg`;
            planetDensity.textContent = `${planet.density} g/cm³`;
            planetOrbital.textContent = `${planet.sideralOrbit} days`;
            planetRotate.textContent = `${planet.sideralRotation} hours`;
            if (planet.name === "Mercure" || planet.name === "Vénus") {
              planetMoons.textContent = `0`;
            } else {
              planetMoons.textContent = planet.moons.length;
            }
            planetGravity.textContent = `${planet.gravity} m/s²`;
            planetVolume.textContent = `${planet.vol.volValue} x10^${planet.vol.volExponent} km³`;
            factOne.querySelector(".text-slate-300").textContent =
              `Mass ${planet.mass.massValue} x 10^${planet.mass.massExponent} kg`;
            factTwo.querySelector(".text-slate-300").textContent =
              `Surface gravity: ${planet.gravity} m/s²`;
            factThree.querySelector(".text-slate-300").textContent =
              `Density: ${planet.density} g/cm³`;
            factFour.querySelector(".text-slate-300").textContent =
              `Axial tilt: ${planet.axialTilt}°`;
            planetPerihelion.textContent = `${(planet.perihelion / 1000000).toFixed(1)}M km`;
            planetAphelion.textContent = `${(planet.aphelion / 1000000).toFixed(1)}M km`;
            planetEccentricity.textContent = planet.eccentricity;
            planetInclination.textContent = `${planet.inclination}°`;
            planetAxialTilt.textContent = `${planet.axialTilt}°`;
            planetTemp.textContent = `${planet.avgTemp}°C`;
            planetEscape.textContent = `${planet.escape / 1000}km/s`;
          }
        });
      });
  });
});

async function getLaunches() {
  let flightsData;
  await fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=4")
    .then((res) => res.json())
    .then((res) => {
      console.log(res.results);
      flightsData = res.results;
    });
  flightName.textContent = flightsData[0].name;
  upcomingMainImg.style.backgroundImage = `url(${flightsData[0].pad.image.image_url})`;
  upcomingMainImg.style.backgroundPosition = "center";
  upcomingMainImg.style.backgroundSize = "cover";
  upcomingDesc.textContent = flightsData[0].mission.description;
  firstFlightTitle.textContent = flightsData[1].name;
  firstFlightImage.style.backgroundImage = `url(${flightsData[1].pad.image.image_url})`;
  firstFlightImage.style.backgroundPosition = "center";
  firstFlightImage.style.backgroundSize = "cover";
  secondFlightTitle.textContent = flightsData[2].name;
  secondFlightImage.style.backgroundImage = `url(${flightsData[2].image.image_url})`;
  secondFlightImage.style.backgroundPosition = "center";
  secondFlightImage.style.backgroundSize = "cover";
  thirdFlightTitle.textContent = flightsData[3].name;
  thirdFlightImage.style.backgroundImage = `url(${flightsData[3].image.image_url})`;
  thirdFlightImage.style.backgroundPosition = "center";
  thirdFlightImage.style.backgroundSize = "cover";
}

getTodayDate();
todayInSpaceInjection();
getLaunches();
