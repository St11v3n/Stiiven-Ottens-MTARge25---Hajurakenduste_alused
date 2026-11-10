const minuJson = [
    {
        Car: {
            Colour: "Roosi roosa",
            "Tinted Windows": false,
            "Istekohti" : 5,
            "Rattaid" : 4,
            Pakiruumi_maht : "Piisav...?",
            "Lisandvarustused" : (key, value),
            
        }
    }
]
document.getElementById("app").innerHTML = `
<div id="json">
<h1> Auto omadused NYOMMMM </h1>
<p>Värv: ${minuJson[0].Car.Colour}</p>
<p>Tumendatud aknad: ${minuJson[0].Car["Tinted Windows"]}</p>
<p>Istekohti: ${minuJson[0].Car["Istekohti"]}</p>
<p>Rattaid: ${minuJson[0].Car["Rattaid"]} </p>
<p>Pakiruumi maht: ${minuJson[0].Car.Pakiruumi_maht}</p>
<p>Lisandvarustused: ${minuJson[0].Car["Lisandvarustused"]} </p>

</div>
`
function loadDoc() {
    const xhttp = new XMLHttpRequest();
    xhttp.onload = function () {
        document.getElementById("bacon").innerHTML = this.responseText;
    }
    xhttp.open("GET", "https://baconipsum.com/api/?type=all-meat")
    xhttp.send("")
}