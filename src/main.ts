import { Serie } from "./serie.js";
import { series as dataSeries } from "./data.js";

const seriesTbody: HTMLElement = document.getElementById('series')!;
const detailDiv: HTMLElement = document.getElementById('series-detail')!;


function renderSeriesInTable(series: Serie[]): void {
  series.forEach(s => {
    let trElement = document.createElement("tr");
    trElement.innerHTML = `<td>${s.id}</td>
                           <td><a href="${s.link}" target="_blank" rel="noopener noreferrer">${s.name}</a></td>
                           <td>${s.channel}</td>
                           <td>${s.seasons}</td>`;
    seriesTbody.appendChild(trElement);

    let link = trElement.querySelector("a") as HTMLAnchorElement;
    link.addEventListener("click", (ev) => {
      ev.preventDefault();
      showSeriesCard(s);
    });
  });

  let totalSeasons = 0;
  series.forEach(s => { totalSeasons += s.seasons; });
  let avg = Math.round(totalSeasons / series.length);

  let trAvg = document.createElement("tr");
  trAvg.innerHTML = `<td colspan="4"><strong>Seasons average: ${avg}</strong></td>`;
  seriesTbody.appendChild(trAvg);
}


function showSeriesCard(s: Serie): void {
  detailDiv.innerHTML = `
    <div class="card">
      <img src="${s.imageUrl}" class="card-img-top" alt="${s.name}">
      <div class="card-body">
        <h5 class="card-title">${s.name}</h5>
        <p class="card-text">${s.description}</p>
        <a href="${s.link}" target="_blank" rel="noopener noreferrer">${s.link}</a>
      </div>
    </div>
  `;
}



renderSeriesInTable(dataSeries);
