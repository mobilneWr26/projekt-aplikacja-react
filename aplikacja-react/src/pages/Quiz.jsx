import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { generujPytania } from "../utils/pytania";
import {
  nazwaPanstwaPoPolsku,
  nazwaKontynentuPoPolsku,
  nazwaStolicyPoPolsku,
  nazwaWalutyPoPolsku,
  nazwaJezykaPoPolsku,
  nazwaPodregionuPoPolsku
} from "../utils/tlumaczenia";

function Quiz() {
  const location = useLocation();
  const navigate = useNavigate();

  const kraj = location.state?.kraj;
  const poziomTrudnosci = location.state?.poziomTrudnosci;
  const wszystkieKraje = location.state?.wszystkieKraje || [];

  const [pytania] = useState(() =>
    generujPytania(kraj, wszystkieKraje, poziomTrudnosci)
  );
  const [numerPytania, setNumerPytania] = useState(0);
  const [punkty, setPunkty] = useState(0);
  const [wybranaOdpowiedz, setWybranaOdpowiedz] = useState(null);

  const pytanie = pytania[numerPytania];

  if (!kraj) {
    return (
      <div>
        <h1>Nie wybrano państwa!</h1>
        <Link to="/">Wróć do strony głównej</Link>
      </div>
    );
  }

  if (!pytanie) {
    return (
      <div>
        <h2>Brak wystarczających danych do przygotowania quizu.</h2>
        <Link to="/">Wybierz inne państwo</Link>
      </div>
    );
  }

  function tekstOdpowiedzi(odpowiedz) {
    if (pytanie.typ === "flaga") {
      return (
        <img
          src={odpowiedz}
          alt="Flaga"
          className="flaga-odpowiedz"
        />
      );
    }

    if (pytanie.typ === "stolica") {
      return nazwaStolicyPoPolsku(odpowiedz);
    }

    if (pytanie.typ === "kontynent") {
      return nazwaKontynentuPoPolsku(odpowiedz);
    }

    if (pytanie.typ === "podregion") {
      return nazwaPodregionuPoPolsku(odpowiedz);
    }

    if (pytanie.typ === "waluta") {
      return nazwaWalutyPoPolsku(odpowiedz);
    }

    if (pytanie.typ === "jezyk") {
      return nazwaJezykaPoPolsku(odpowiedz);
    }

    if (pytanie.typ === "kierunkowy") {
      return "+" + odpowiedz;
    }

    if (pytanie.typ === "powierzchnia") {
      return odpowiedz.toLocaleString("pl-PL") + " km²";
    }

    if (pytanie.typ === "ludnosc") {
      return odpowiedz.toLocaleString("pl-PL") + " osób";
    }

    if (pytanie.typ === "gestosc") {
      return odpowiedz.toLocaleString("pl-PL") + " os./km²";
    }

    return odpowiedz;
  }

  function klasaOdpowiedzi(odpowiedz) {
    if (wybranaOdpowiedz === null) {
      return "";
    }

    if (odpowiedz === pytanie.poprawna) {
      return "poprawna";
    }

    if (odpowiedz === wybranaOdpowiedz) {
      return "bledna";
    }

    return "";
  }

  function sprawdzOdpowiedz(odpowiedz) {
    if (wybranaOdpowiedz !== null) {
      return;
    }

    setWybranaOdpowiedz(odpowiedz);

    if (odpowiedz === pytanie.poprawna) {
      setPunkty(punkty + 1);
    }
  }

  function nastepnePytanie() {
    if (numerPytania < pytania.length - 1) {
      setNumerPytania(numerPytania + 1);
      setWybranaOdpowiedz(null);
    } else {
      const wynik = {
        id: Date.now(),
        kraj: nazwaPanstwaPoPolsku(kraj),
        kodKraju: kraj.alpha2Code,
        poziomTrudnosci: poziomTrudnosci,
        punkty: punkty,
        liczbaPytan: pytania.length,
        data: new Date().toLocaleString("pl-PL")
      };

      const historia = JSON.parse(
        localStorage.getItem("historiaQuizow") || "[]"
      );

      historia.push(wynik);
      localStorage.setItem("historiaQuizow", JSON.stringify(historia));

      navigate("/wyniki", {
        state: { wynik: wynik }
      });
    }
  }

  let komunikat = null;

  if (wybranaOdpowiedz !== null) {
    if (wybranaOdpowiedz === pytanie.poprawna) {
      komunikat = <p className="tekst-poprawny">Poprawna odpowiedź!</p>;
    } else {
      komunikat = (
        <p className="tekst-bledny">
          Błędna odpowiedź! Poprawna to: {tekstOdpowiedzi(pytanie.poprawna)}
        </p>
      );
    }
  }

  let tekstPrzycisku = "Następne pytanie";

  if (numerPytania === pytania.length - 1) {
    tekstPrzycisku = "Zakończ quiz";
  }

  return (
    <div className="quiz">
      <h1>Quiz geograficzny</h1>
      <h2>Państwo: {nazwaPanstwaPoPolsku(kraj)}</h2>
      <p>Poziom trudności: {poziomTrudnosci}</p>

      <div className="naglowek-quizu">
        <p>Pytanie {numerPytania + 1}/{pytania.length}</p>
        <div className="pasek-postepu">
          <div
            className="wypelnienie-postepu"
            style={{
              width: ((numerPytania + 1) / pytania.length) * 100 + "%"
            }}
          ></div>
        </div>
        <div className="licznik-punktow">{punkty} pkt</div>
      </div>

      <h2>{pytanie.tresc}</h2>

      <div className="odpowiedzi">
        {pytanie.odpowiedzi.map((odpowiedz) => (
          <button
            key={odpowiedz}
            className={"odpowiedz " + klasaOdpowiedzi(odpowiedz)}
            onClick={() => sprawdzOdpowiedz(odpowiedz)}
            disabled={wybranaOdpowiedz !== null}
          >
            {tekstOdpowiedzi(odpowiedz)}
          </button>
        ))}
      </div>

      {komunikat}

      {wybranaOdpowiedz !== null && (
        <button onClick={nastepnePytanie}>
          {tekstPrzycisku}
        </button>
      )}
    </div>
  );
}

export default Quiz;
