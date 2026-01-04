const APIKEY = "626d047187de4317a4294944260401";

const search = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");

const err = document.getElementById("err");

const country = document.getElementById("country");
const region = document.getElementById("region");
const cityy = document.getElementById("city");
const lat = document.getElementById("lat");
const lon = document.getElementById("lon");
const localtime = document.getElementById("localtime");

const cloud = document.getElementById("cloud");
const condition = document.getElementById("condition");
const temperature = document.getElementById("temperature");
const feelslike = document.getElementById("feelslike");
const windchill = document.getElementById("windchill");
const windspeed = document.getElementById("windSpeed");
const gusts = document.getElementById("gusts");
const windDirection = document.getElementById("windDirection");
const humidity = document.getElementById("humidity");
const precipitationmm = document.getElementById("precipitationmm");
const dewpoint = document.getElementById("dewpoint");
const visibility = document.getElementById("visibility");
const pressure = document.getElementById("pressure");
const dayornight = document.getElementById("dayornight");
const uv = document.getElementById("uv");
const diffuseRadiation = document.getElementById("diffuseRadiation");
const dni = document.getElementById("dni");
const gti = document.getElementById("gti");
const shortwave = document.getElementById("shortwave");

const lastUpdate = document.getElementById("lastUpdate");

searchBtn.addEventListener("click", () => {
  const city = search.value;
  getWeatherData(city);
});

document.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    const city = search.value;
    getWeatherData(city);
  }
});

async function getWeatherData(city) {
  const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=${APIKEY}&q=${city}&lang=en`
  );
  const data = await response.json();
  console.log(data);

  if (!response.ok) {
    if (data?.error?.code == 1006) {
      err.innerText = data.error.message;
    }
    err.innerText = data.error.message;
  } else if (response.ok) {
    err.innerText = "";
  }

  country.innerText = data.location.country;
  region.innerText = data.location.region;
  cityy.innerText = data.location.name;
  lat.innerText = data.location.lat;
  lon.innerText = data.location.lon;
  localtime.innerText = data.location.localtime;

  cloud.innerText = data.current.cloud;
  condition.innerText = data.current.condition.text;
  temperature.innerText = data.current.temp_c;
  feelslike.innerText = data.current.feelslike_c;
  windchill.innerText = data.current.windchill_c;
  windspeed.innerText = data.current.wind_kph;
  gusts.innerText = data.current.gust_kph;
  windDirection.innerText = data.current.wind_dir;
  humidity.innerText = data.current.humidity;
  precipitationmm.innerText = data.current.precip_mm;
  dewpoint.innerText = data.current.dewpoint_c;
  visibility.innerText = data.current.vis_km;
  pressure.innerText = data.current.pressure_mb;
  dayornight.innerText = data.current.is_day ? "Day" : "Night";
  uv.innerText = data.current.uv;
  diffuseRadiation.innerText = data.current.diffuse_radiation;
  dni.innerText = data.current.dni;
  gti.innerText = data.current.gti;
  shortwave.innerText = data.current.short_rad;

  lastUpdate.innerText = data.current.last_updated;
}
