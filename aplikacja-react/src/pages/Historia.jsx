import { useState } from "react";
import { Link } from "react-router";

function Historia() {
  const historia = JSON.parse(
    localStorage.getItem("historiaQuizow") || "[]"
  );

  const [wybranyKraj, setWybranyKraj] = useState("wszystkie");
  const [wybranyPoziom, setWybranyPoziom] = useState("wszystkie");

  const kraje = historia
    .map(wynik => wynik.kraj)
    .filter((nazwa, index, tablica) => tablica.indexOf(nazwa) === index)
    .sort();

  const przefiltrowaneWyniki = historia.filter(wynik => {
    const pasujeKraj =
      wybranyKraj === "wszystkie" || wynik.kraj === wybranyKraj;

    const pasujePoziom =
      wybranyPoziom === "wszystkie" ||
      wynik.poziomTrudnosci === wybranyPoziom;

    return pasujeKraj && pasujePoziom;
  }).reverse();

  let najlepszyProcent = 0;
  let sumaProcentow = 0;

  for (let wynik of przefiltrowaneWyniki) {
    const procent = Math.round(
      (wynik.punkty / wynik.liczbaPytan) * 100
    );

    sumaProcentow += procent;

    if (procent > najlepszyProcent) {
      najlepszyProcent = procent;
    }
  }

  let sredniProcent = 0;

  if (przefiltrowaneWyniki.length > 0) {
    sredniProcent = Math.round(
      sumaProcentow / przefiltrowaneWyniki.length
    );
  }

  return (
    <div className="historia">
      <h1>Historia quizów</h1>

      <div className="filtry-historii">
        <select
          value={wybranyKraj}
          onChange={e => setWybranyKraj(e.target.value)}
        >
          <option value="wszystkie">Wszystkie państwa</option>
          {kraje.map(nazwa => (
            <option key={nazwa} value={nazwa}>
              {nazwa}
            </option>
          ))}
        </select>

        <select
          value={wybranyPoziom}
          onChange={e => setWybranyPoziom(e.target.value)}
        >
          <option value="wszystkie">Wszystkie poziomy</option>
          <option value="latwy">Łatwy</option>
          <option value="sredni">Średni</option>
          <option value="trudny">Trudny</option>
        </select>
      </div>

      <p>Liczba podejść: {przefiltrowaneWyniki.length}</p>

      {przefiltrowaneWyniki.length > 0 && (
        <div>
          <p>Najlepszy wynik: {najlepszyProcent}%</p>
          <p>Średni wynik: {sredniProcent}%</p>
        </div>
      )}

      {przefiltrowaneWyniki.length === 0 && (
        <p>Brak wyników dla wybranych filtrów.</p>
      )}

      {przefiltrowaneWyniki.map(wynik => (
        <div className="karta-historii" key={wynik.id}>
          <h3>{wynik.kraj}</h3>
          <p>Poziom: {wynik.poziomTrudnosci}</p>
          <p>
            Wynik: {wynik.punkty}/{wynik.liczbaPytan}
            {" ("}
            {Math.round((wynik.punkty / wynik.liczbaPytan) * 100)}
            {"%)"}
          </p>

          <div className="pasek-historii">
            <div
              className="wypelnienie-historii"
              style={{
                width: (wynik.punkty / wynik.liczbaPytan * 100) + "%"
              }}
            ></div>
          </div>

          <p>Data: {wynik.data}</p>
        </div>
      ))}

      <Link to="/">Wróć na stronę główną</Link>
    </div>
  );
}

export default Historia;
