
import {nazwaPanstwaPoPolsku, nazwaStolicyPoPolsku} from "../utils/tlumaczenia";

function KartaKraju({ kraj, wybierzKraj }) {
  return (
    <div className="karta-kraju">
      <img src={kraj.flags.svg} alt={"Flaga " + nazwaPanstwaPoPolsku(kraj)}/>

      <h2>{nazwaPanstwaPoPolsku(kraj)}</h2>

      <p>Stolica: {nazwaStolicyPoPolsku(kraj.capital)}</p>

      <button onClick={() => wybierzKraj(kraj)}>Wybierz państwo</button>
    </div>
  );
}

export default KartaKraju;
