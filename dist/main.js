import { series as dataSeries } from "./data.js";
var seriesTbody = document.getElementById('series');
var detailDiv = document.getElementById('series-detail');
function renderSeriesInTable(series) {
    series.forEach(function (s) {
        var trElement = document.createElement("tr");
        trElement.innerHTML = "<td>".concat(s.id, "</td>\n                           <td><a href=\"").concat(s.link, "\" target=\"_blank\" rel=\"noopener noreferrer\">").concat(s.name, "</a></td>\n                           <td>").concat(s.channel, "</td>\n                           <td>").concat(s.seasons, "</td>");
        seriesTbody.appendChild(trElement);
        var link = trElement.querySelector("a");
        link.addEventListener("click", function (ev) {
            ev.preventDefault();
            showSeriesCard(s);
        });
    });
    var totalSeasons = 0;
    series.forEach(function (s) { totalSeasons += s.seasons; });
    var avg = Math.round(totalSeasons / series.length);
    var trAvg = document.createElement("tr");
    trAvg.innerHTML = "<td colspan=\"4\"><strong>Seasons average: ".concat(avg, "</strong></td>");
    seriesTbody.appendChild(trAvg);
}
function showSeriesCard(s) {
    detailDiv.innerHTML = "\n    <div class=\"card\">\n      <img src=\"".concat(s.imageUrl, "\" class=\"card-img-top\" alt=\"").concat(s.name, "\">\n      <div class=\"card-body\">\n        <h5 class=\"card-title\">").concat(s.name, "</h5>\n        <p class=\"card-text\">").concat(s.description, "</p>\n        <a href=\"").concat(s.link, "\" target=\"_blank\" rel=\"noopener noreferrer\">").concat(s.link, "</a>\n      </div>\n    </div>\n  ");
}
renderSeriesInTable(dataSeries);
