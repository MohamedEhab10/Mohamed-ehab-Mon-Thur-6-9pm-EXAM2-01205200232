let currentCity = null;
let currentCountry = null;
let currentYear = null;
let currentCountryName = null;
let destinationInfoGlobal = "";
const sunTimesContent = document.querySelector("#sun-times-content");
const weatherContent = document.querySelector("#weather-content");
const eventsHeader = document.querySelector("#events-header");
const eventsContent = document.querySelector("#events-content");
const weekendHeader = document.querySelector("#weekend-header");
const lwContent = document.querySelector("#lw-content");
const weekendsView = document.querySelector("#long-weekends-view");
const loadingOverlay = document.querySelector("#loading-overlay");
const holidaysContent = document.querySelector("#holidays-content");
const viewHeaderSelection = document.querySelector("#holidays-header");
const emptyState = document.querySelector(".empty-state");
const countryPlaceholder = document.querySelector("#country-placeholder");
const exploreBtn = document.querySelector("#global-search-btn");
const countryInfo = document.querySelector("#dashboard-country-info");
const cityDrop = document.querySelector("#city-drop");
const selectOptions = document.querySelector("#select-options");
const yearsTrigger = document.querySelector("#trigger-years");
const selectedElement = document.querySelector(".selected-text");
const countriesGlobal = document.querySelector("#global-country");
const globalCity = document.querySelector("#global-city");
const dashboardBtn = document.querySelector("#dashboard");
const holidayBtn = document.querySelector("#holidays");
const eventsBtn = document.querySelector("#events");
const weatherBtn = document.querySelector("#weather");
const longWeekendsBtn = document.querySelector("#long-weekends");
const currencyBtn = document.querySelector("#currency");
const sunTimesBtn = document.querySelector("#sun-times");
const myPlansBtn = document.querySelector("#my-plans");
const currentDate = document.querySelector("#current-datetime");
const cancelBtn = document.querySelector("#clear-selection-btn");
const selectedDestination = document.querySelector("#selected-destination");
exploreBtn.addEventListener("click", () => {
  if (!currentCountry || !currentYear) {
    emptyState.classList.remove("hidden");
    return;
  }

  countryInfo.innerHTML = destinationInfoGlobal;
  countryPlaceholder.classList.add("hidden");

  holidayPromote.getHolidays(currentYear, currentCountry, currentCountryName);
  weekendsPromote.getWeekends(currentYear, currentCountry, currentCountryName);
  eventsPromote.getEvents(currentCity, currentCountry, currentCountryName);
});

const selectedDestinationInfo = document.querySelector(
  "#dashboard-country-info"
);
const destinationInfo = document.querySelector(
  "#dashboard-country-info-section"
);
const days = new Date();
const today = days.toLocaleString("en-US", {
  weekday: "short",
  month: "short",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});
currentDate.textContent = today;
const toDashboard = document.querySelectorAll(".to-dashboard");
toDashboard.forEach((btn) => {
  btn.addEventListener("click", () => {
    showView("#dashboard-view");
    btnView("#dashboard");
  });
});

class Countries {
  async getCountries() {
    const countryFetch = await fetch(
      `https://date.nager.at/api/v3/AvailableCountries`
    );
    const countryResult = await countryFetch.json();

    let cartona = `<div class="custom-select-search">
                          <i class="fa-solid fa-magnifying-glass"></i>
                          <input
                            type="text"
                            placeholder="Search countries..."
                            
                          />
                        </div>`;
    for (let i = 0; i < countryResult.length; i++) {
      cartona += `<div  
                          class="custom-select-option"
                          data-value="${countryResult[i].countryCode}"
                          data-name="${countryResult[i].name}"
                        >
                          <img
                            src="https://flagcdn.com/w40/${countryResult[
                              i
                            ].countryCode.toLowerCase()}.png"
                            alt="AX"
                            class="flag-img"
                          />
                          <span class="country-name">${
                            countryResult[i].name
                          }</span>
                          <span class="country-code">${
                            countryResult[i].countryCode
                          }</span>
                        </div>`;
    }
    countriesGlobal.innerHTML = cartona;
    this.addEvents();
    const searchInput = countriesGlobal.querySelector("input");
    searchInput.addEventListener("input", () => {
      const filter = searchInput.value.toLowerCase();
      const options = countriesGlobal.querySelectorAll(".custom-select-option");
      options.forEach((option) => {
        const name = option.dataset.name.toLowerCase();
        option.style.display = name.includes(filter) ? "flex" : "none";
      });
    });
  }
  addEvents() {
    const everyCountry = document.querySelectorAll(".custom-select-option");
    const selectCountry = document.querySelector("#select-country");
    const selectedDestination = document.querySelector("#selected-destination");
    everyCountry.forEach((country) => {
      country.addEventListener("click", async () => {
        const name = country.dataset.name;
        const code = country.dataset.value.toLowerCase();
        currentCountry = code;
        currentCountryName = name;
        selectedElement.innerHTML = `<div  
                          class="custom-select-option"
                          data-value="${country.dataset.value}"
                          data-name="${name}"
                        >
                          <img
                            src="https://flagcdn.com/w20/${code}.png"
                            alt="AX"
                            class="flag-img"
                          />
                          <span class="country-name">${name}</span>
                          
                        </div>`;
        countriesGlobal.classList.remove("open");
        await this.getCity(code);
        this.countryDetails(code);
        selectedDestination.classList.remove("hidden");
        selectedDestination.innerHTML = `<div class="selected-flag">
                    <img
                      id="selected-country-flag"
                      src="https://flagcdn.com/w40/${code}.png"
                      alt="AR"
                    />
                  </div>
                  <div class="selected-info">
                    <span
                      class="selected-country-name"
                      id="selected-country-name"
                      >${name}</span
                    >
                    <span
                      class="selected-city-name"
                      id="selected-city-name"
                    > • ${this.capital}</span>
                  </div>
                  <button id="close-btn" class="clear-selection-btn">
                  <i class="fa-solid fa-xmark"></i>
                </button>
                  `;
        const closeBtn = document.querySelector("#close-btn");
        closeBtn.addEventListener("click", () => {
          selectedDestination.classList.add("hidden");
          selectedElement.innerHTML = `<span class="country-name">Select Country</span>`;
          globalCity.innerHTML = `<span class="country-name placeholder">Select City</span>`;
          countriesGlobal.classList.remove("open");
          countryInfo.classList.add("hidden");
          countryPlaceholder.classList.remove("hidden");
        });
      });
    });
  }
  async getCity(code) {
    const cityFetch = await fetch(
      `https://restcountries.com/v3.1/alpha/${code}`
    );
    const cityResult = await cityFetch.json();
    console.log(cityResult);

    this.capital = cityResult[0].capital;
    currentCity = this.capital;
    cityResult.forEach((city) => {
      globalCity.innerHTML = `<span class="select-icon"
                          ><i class="fa-solid fa-city"></i>
                        </span>
                        <span class="selected-text"
                          >${this.capital} (Capital)</span
                        >
                        <i class="fa-solid fa-chevron-down"></i>`;
    });
    globalCity.addEventListener("click", () => {
      cityDrop.classList.toggle("open");
      cityDrop.innerHTML = `<span class="selected-text"
                          >${this.capital} (Capital)</span
                        >`;
    });
  }

  async countryDetails(code) {
    const detailsFetch = await fetch(
      `https://restcountries.com/v3.1/alpha/${code}`
    );
    const detailsResult = await detailsFetch.json();
    const currency = Object.values(detailsResult[0].currencies)[0];
    const languages = Object.values(detailsResult[0].languages);
    const borders = detailsResult[0].borders ? detailsResult[0].borders : "";
    const timezone = detailsResult[0].timezones[0];
    let cartona = `<div class="dashboard-country-header">
                  <img
                    src="https://flagcdn.com/w160/${code}.png"
                    alt="${detailsResult[0].flags.alt}"
                    class="dashboard-country-flag"
                  />
                  <div class="dashboard-country-title">
                    <h3>${detailsResult[0].name.common}</h3>
                    <p class="official-name">${
                      detailsResult[0].name.official
                    }</p>
                    <span class="region"
                      ><i class="fa-solid fa-location-dot"></i> ${
                        detailsResult[0].region
                      } •
                      ${detailsResult[0].subregion}</span
                    >
                  </div>
                </div>
                <div class="dashboard-local-time">
                  <div class="local-time-display">
                    <i class="fa-solid fa-clock"></i>
                    <span class="local-time-value" id="country-local-time"
                      >08:30:45 AM</span
                    >
                    <span class="local-time-zone">${
                      detailsResult[0].timezones[0]
                    }</span>
                  </div>
                </div>

                <div class="dashboard-country-grid">
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-building-columns"></i>
                    <span class="label">Capital</span>
                    <span class="value">${detailsResult[0].capital[0]}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-users"></i>
                    <span class="label">Population</span>
                    <span class="value">${detailsResult[0].population.toLocaleString()}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-ruler-combined"></i>
                    <span class="label">Area</span>
                    <span class="value">${detailsResult[0].area.toLocaleString()} km²</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-globe"></i>
                    <span class="label">Continent</span>
                    <span class="value">${detailsResult[0].region}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-phone"></i>
                    <span class="label">Calling Code</span>
                    <span class="value">${detailsResult[0].idd.root}${
      detailsResult[0].idd.suffixes[0]
    }</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-car"></i>
                    <span class="label">Driving Side</span>
                    <span class="value">${detailsResult[0].car.side}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-calendar-week"></i>
                    <span class="label">Week Starts</span>
                    <span class="value">${detailsResult[0].startOfWeek}</span>
                  </div>
                </div>

                <div class="dashboard-country-extras">
                  <div class="dashboard-country-extra">
                    <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                    <div class="extra-tags">
                      <span class="extra-tag">${currency.name} ${
      currency.symbol
    }
                        </span>
                    </div>
                  </div>
                  <div class="dashboard-country-extra">
                    <h4><i class="fa-solid fa-language"></i> Languages</h4>
                    <div class="extra-tags">
                      ${languages
                        .map(
                          (language) =>
                            `<span class="extra-tag">${language}</span>`
                        )
                        .join("")}
                    </div>
                  </div>
                  <div class="dashboard-country-extra">
                    <h4>
                      <i class="fa-solid fa-map-location-dot"></i> Neighbors
                    </h4>
                    <div class="extra-tags">
  ${borders
    .map((border) => `<span class="extra-tag border-tag">${border}</span>`)
    .join("")}
</div>

                  </div>
                </div>

                <div class="dashboard-country-actions">
                  <a
                    href="${detailsResult[0].maps.googleMaps}"
                    target="_blank"
                    class="btn-map-link"
                  >
                    <i class="fa-solid fa-map"></i> View on Google Maps
                  </a>
                </div>`;
    destinationInfoGlobal = cartona;
  }
}
const countryPromote = new Countries();
countryPromote.getCountries();
const formClick = document.querySelector("#form-click");
formClick.addEventListener("click", () => {
  countriesGlobal.classList.toggle("open");
});

function showView(viewId) {
  const views = document.querySelectorAll(".view");
  views.forEach((view) => view.classList.remove("active"));

  const targetView = document.querySelector(viewId);
  targetView.classList.add("active");
}
function btnView(viewId) {
  const btnRemove = document.querySelectorAll(".nav-item");
  btnRemove.forEach((btn) => btn.classList.remove("active"));
  const btnView = document.querySelector(viewId);
  btnView.classList.add("active");
}
holidayBtn.addEventListener("click", () => {
  showView("#holidays-view");
  btnView("#holidays");
});
dashboardBtn.addEventListener("click", () => {
  showView("#dashboard-view");
  btnView("#dashboard");
});
eventsBtn.addEventListener("click", () => {
  showView("#events-view");
  btnView("#events");
});
weatherBtn.addEventListener("click", () => {
  showView("#weather-view");
  btnView("#weather");
});
longWeekendsBtn.addEventListener("click", () => {
  showView("#long-weekends-view");
  btnView("#long-weekends");
});
currencyBtn.addEventListener("click", () => {
  showView("#currency-view");
  btnView("#currency");
});
sunTimesBtn.addEventListener("click", () => {
  showView("#sun-times-view");
  btnView("#sun-times");
});
myPlansBtn.addEventListener("click", () => {
  showView("#my-plans-view");
  btnView("#my-plans");
});

cityDrop.addEventListener("click", () => {
  cityDrop.classList.remove("open");
});
yearsTrigger.addEventListener("click", () => {
  selectOptions.classList.toggle("open");
});

const simpleOption = document.querySelectorAll(".simple-select-option");
const selectedYear = document.querySelector("#selected-year");
simpleOption.forEach((option) => {
  option.addEventListener("click", () => {
    simpleOption.forEach((opt) => {
      opt.classList.remove("selected");
    });
    option.classList.add("selected");
    currentYear = option.dataset.value;
    selectedYear.textContent = currentYear;
    selectOptions.classList.toggle("open");
  });
});
class Holidays {
  async getHolidays(year, country, currentCountry) {
    if (!year || !country) {
      emptyState.classList.remove("hidden");
      return;
    }
    emptyState.classList.add("hidden");
    const holidaysFetch = await fetch(
      `https://date.nager.at/api/v3/PublicHolidays/${year}/${country.toUpperCase()}`
    );
    const holidaysResult = await holidaysFetch.json();
    viewHeaderSelection.innerHTML = `
    <div class="view-header-icon">
                <i class="fa-solid fa-calendar-days"></i>
              </div>
              <div class="view-header-content">
                <h2>Public Holidays Explorer</h2>
                <p>
                  Browse public holidays for Egypt and plan your trips around
                  them
                </p>
              </div>
                <div class="current-selection-badge">
                  <img
                    src="https://flagcdn.com/w40/${country.toLowerCase()}.png"
                    alt="${currentCountry}"
                    class="selection-flag"
                  />
                  <span>${currentCountry}</span>
                  <span class="selection-year">${year}</span>
                </div>
              `;
    viewHeaderSelection.classList.remove("hidden");
    let cartona = ``;
    for (let i = 0; i < holidaysResult.length; i++) {
      const date = new Date(holidaysResult[i].date);
      const day = date.getDate();
      const month = date.toLocaleString("en-US", { month: "short" });
      const weekday = date.toLocaleString("en-US", { weekday: "long" });
      cartona += `
        <div class="holiday-card">
          <div class="holiday-card-header">
            <div class="holiday-date-box">
              <span class="day">${day}</span>
              <span class="month">${month}</span>
            </div>
            <button class="holiday-action-btn">
              <i class="fa-regular fa-heart"></i>
            </button>
          </div>
          <h3>${holidaysResult[i].localName}</h3>
          <p class="holiday-name">${holidaysResult[i].name}</p>
          <div class="holiday-card-footer">
            <span class="holiday-day-badge">
              <i class="fa-regular fa-calendar"></i> ${weekday}
            </span>
            <span class="holiday-type-badge">Public</span>
          </div>
        </div>
      `;
    }
    holidaysContent.innerHTML = cartona;
  }
}
const holidayPromote = new Holidays();

class Weekends {
  async getWeekends(year, country, countryName) {
    if (!year || !country) {
      emptyState.classList.remove("hidden");

      return;
    }
    const weekendsFetch = await fetch(
      `https://date.nager.at/api/v3/LongWeekend/${year}/${country.toUpperCase()}`
    );
    const weekendsResult = await weekendsFetch.json();
    weekendHeader.innerHTML = `<div class="view-header-icon">
                <i class="fa-solid fa-umbrella-beach"></i>
              </div>
              <div class="view-header-content">
                <h2>Long Weekend Finder</h2>
                <p>
                  Find holidays near weekends - perfect for planning mini-trips!
                </p>
              </div>
              
                <div class="current-selection-badge">
                  <img
                    src="https://flagcdn.com/w40/${country.toLowerCase()}.png"
                    alt="${countryName}"
                    class="selection-flag"
                  />
                  <span>${countryName}</span>
                  <span class="selection-year">${year}</span>
                </div>
              `;
    weekendHeader.classList.remove("hidden");
    let cartona = ``;
    for (let i = 0; i < weekendsResult.length; i++) {
      const startDate = new Date(weekendsResult[i].startDate);
      const endDate = new Date(weekendsResult[i].endDate);
      const startStr = startDate.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
      });
      const endStr = endDate.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      cartona += `<div class="lw-card">
        <div class="lw-card-header">
          <span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${
            weekendsResult[i].dayCount
          } Days</span>
          <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
        </div>
        <h3>Long Weekend #${i + 1}</h3>
        <div class="lw-dates"><i class="fa-regular fa-calendar"></i> ${startStr} - ${endStr}</div>
        <div class="lw-info-box ${
          weekendsResult[i].needBridgeDay ? "warning" : "success"
        }">
          <i class="fa-solid fa-check-circle"></i> ${
            weekendsResult[i].needBridgeDay
              ? "Requires taking a bridge day off"
              : "No extra days off needed!"
          }
        </div>
        <div class="lw-days-visual">
          ${this.generateDaysVisual(startDate, endDate)}
        </div>
      </div>`;
    }

    lwContent.innerHTML = cartona;
  }
  generateDaysVisual(startDate, endDate) {
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    let html = "";
    let current = new Date(startDate);
    while (current <= endDate) {
      const isWeekend = current.getDay() === 0 || current.getDay() === 6;
      html += `<div class="lw-day ${isWeekend ? "weekend" : ""}">
        <span class="name">${dayNames[current.getDay()]}</span>
        <span class="num">${current.getDate()}</span>
      </div>`;
      current.setDate(current.getDate() + 1);
    }
    return html;
  }
}
const weekendsPromote = new Weekends();

class Events {
  async getEvents(city, country, countryName) {
    if (!city || !country) {
      emptyState.classList.remove("hidden");
      return;
    }
    const eventsFetch = await fetch(
      `https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=${city}&countryCode=${country.toUpperCase()}`
    );
    const eventsResult = await eventsFetch.json();
    if (!eventsResult._embedded || !eventsResult._embedded.events) {
      emptyState.classList.remove("hidden");
      return;
    }

    const events = eventsResult._embedded.events;
    eventsHeader.innerHTML = `<div class="view-header-icon">
                <i class="fa-solid fa-ticket"></i>
              </div>
              <div class="view-header-content">
                <h2>Events Explorer</h2>
                <p>Discover concerts, sports, theatre and more in Cairo</p>
              </div>
              <div class="current-selection-badge">
                  <img
                    src="https://flagcdn.com/w40/${country.toLowerCase()}.png"
                    alt="Egypt"
                    class="selection-flag"
                  />
                  <span>${countryName}</span>
                  <span class="selection-city">• ${city}</span>
                </div>`;
    let cartona = ``;

    for (let i = 0; i < events.length; i++) {
      const event = events[i];

      const image = event.images[0].url;
      const name = event.name;
      const date = event.dates.start.localDate;
      const time = event.dates.start.localTime || "";
      const fullDate = new Date(`${date}T${time || "00:00"}`);
      const datePart = fullDate.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      const timePart = fullDate.toLocaleString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      const cityName = event._embedded.venues[0].city.name;
      const ticketUrl = event.url;

      cartona += `
        <div class="event-card">
          <div class="event-card-image">
            <img src="${image}" alt="${name}" />
            <span class="event-card-category">${
              event.classifications?.[0]?.segment?.name || "Event"
            }</span>
            <button class="event-card-save">
              <i class="fa-regular fa-heart"></i>
            </button>
          </div>
          <div class="event-card-body">
            <h3>${name}</h3>
            <div class="event-card-info">
              <div>
                <i class="fa-regular fa-calendar"></i>
                ${datePart} at ${timePart}
              </div>
              <div>
                <i class="fa-solid fa-location-dot"></i>
                 ${cityName}
              </div>
            </div>
            <div class="event-card-footer">
              <button class="btn-event">
                <i class="fa-regular fa-heart"></i> Save
              </button>
              <a href="${ticketUrl}" target="_blank" class="btn-buy-ticket">
                <i class="fa-solid fa-ticket"></i> Buy Tickets
              </a>
            </div>
          </div>
        </div>
      `;
    }

    eventsContent.innerHTML = cartona;
  }
}
const eventsPromote = new Events();
