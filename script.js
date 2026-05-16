// script.js

function convertTemperature(){

    let temp =
    parseFloat(
    document.getElementById("tempInput").value
    );

    let type =
    document.getElementById("conversionType").value;

    let result =
    document.getElementById("result");

    if(isNaN(temp)){

        result.innerHTML = "❌";

        return;
    }

    let converted;

    switch(type){

        case "cToF":

            converted = (temp * 9/5) + 32;

            result.innerHTML =
            `${converted.toFixed(2)} °F`;

            break;

        case "fToC":

            converted = (temp - 32) * 5/9;

            result.innerHTML =
            `${converted.toFixed(2)} °C`;

            break;

        case "cToK":

            converted = temp + 273.15;

            result.innerHTML =
            `${converted.toFixed(2)} K`;

            break;

        case "kToC":

            converted = temp - 273.15;

            result.innerHTML =
            `${converted.toFixed(2)} °C`;

            break;

        case "fToK":

            converted =
            ((temp - 32) * 5/9) + 273.15;

            result.innerHTML =
            `${converted.toFixed(2)} K`;

            break;

        case "kToF":

            converted =
            ((temp - 273.15) * 9/5) + 32;

            result.innerHTML =
            `${converted.toFixed(2)} °F`;

            break;

    }

}