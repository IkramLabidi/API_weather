const apiKey="addfc0af4dfa738af91653235b5b3815"
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q="

const search= document.querySelector(".search input");
const btn= document.querySelector(".search button");


async function weather(city) {
    const res= await fetch(apiUrl + city+ `&appid=${apiKey}`);
    var data = await res.json();

    console.log(data);

    document.querySelector(".city").innerHTML= data.name;
    document.querySelector(".degrees").innerHTML=data.main.temp +"°C";
    document.querySelector(".humidity").innerHTML= data.main.humidity+"%";
    document.querySelector(".Wind_speed").innerHTML= data.wind.speed +" km/h";

}

btn.addEventListener("click",()=>{
    weather(search.value);
})
