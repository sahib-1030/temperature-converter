

function convert() {
    let unit = document.getElementById("unit").value;
    console.log(unit)

    let temp = Number(document.getElementById("temp").value);
    console.log(temp);
    let result;

    if (unit === "c") {
        result = (temp * 9 / 5) + 32;
    } else {
        result = (temp - 32) * 5 / 9;
    }

   
    document.getElementById("result").innerText = "Result:"+result;
}
