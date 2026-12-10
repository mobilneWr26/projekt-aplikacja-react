
import { Link, useLocation } from "react-router";

function Wyniki() {
  const location = useLocation();

  const historia = JSON.parse(
    localStorage.getItem("historiaQuizow") || "[]"
  );

  // wynik przekazany z strony quiz albo ostatni zapisany wynik
  const wynik = location.state?.wynik ||
    historia[historia.length - 1];

  if (!wynik) {
    return (
      <div>
        <h1>Wyniki</h1>
        <p>Nie ukończono jeszcze żadnego quizu.</p>
        <Link to="/">Wróć na stronę główną</Link>
      </div>
    );
  }

  const procent = Math.round(
    (wynik.punkty / wynik.liczbaPytan) * 100
  );

  return (
    <div className="wyniki">
      <h1>Wynik quizu</h1>

      <div className="karta-wyniku">
        <h2>{wynik.kraj}</h2>

        <p>Poziom trudności: {wynik.poziomTrudnosci}</p>

        <h2>{wynik.punkty} / {wynik.liczbaPytan}</h2>

        <h3>{procent}% poprawnych odpowiedzi</h3>

        <p>Data: {wynik.data}</p>
      </div>

      <div className="przyciski-wynikow">
        <Link to="/">Rozpocznij nowy quiz</Link>
        <Link to="/historia">Zobacz historię wyników</Link>
      </div>
    </div>
  );
}

export default Wyniki;
