
import { nazwaPanstwaPoPolsku, kontynentyPoPolsku } from "./tlumaczenia";
function losujOdpowiedzi(poprawna, mozliweOdpowiedzi) {
  const bledne = mozliweOdpowiedzi.filter(odpowiedz =>
    odpowiedz !== poprawna &&
    odpowiedz !== null &&
    odpowiedz !== undefined &&
    odpowiedz !== ""
  );

  bledne.sort(() => Math.random() - 0.5);

  const odpowiedzi = [poprawna];

  for (let odpowiedz of bledne) {
    if (!odpowiedzi.includes(odpowiedz)) {
      odpowiedzi.push(odpowiedz);
    }

    if (odpowiedzi.length === 4) {
      break;
    }
  }

  return odpowiedzi.sort(() => Math.random() - 0.5);
}


// dodaje pytanie, jeśli są 4 odpowiedzi
function dodajPytanie(pytania, tresc, poprawna, mozliwe, typ) {
  const odpowiedzi = losujOdpowiedzi(poprawna, mozliwe);

  if (odpowiedzi.length === 4) {
    pytania.push({
      tresc: tresc,
      poprawna: poprawna,
      odpowiedzi: odpowiedzi,
      typ: typ
    });
  }
}


//bledne odp liczby
function inneLiczby(liczba) {
  const roznica = Math.max(1, Math.round(liczba * 0.08));

  return [
    liczba - roznica * 2,
    liczba - roznica,
    liczba + roznica,
    liczba + roznica * 2
  ].filter(wartosc => wartosc >= 0);
}


export function generujPytania(kraj, wszystkieKraje, poziomTrudnosci) {
  if (!kraj) {
    return [];
  }

  const pytania = [];
  const nazwa = nazwaPanstwaPoPolsku(kraj);
  const kontynenty = Object.keys(kontynentyPoPolsku);

  const kodySasiadow = kraj.borders || [];

  const sasiedzi = wszystkieKraje.filter(p =>
    kodySasiadow.includes(p.alpha3Code)
  );

  const nieSasiedzi = wszystkieKraje.filter(p =>
    p.alpha3Code !== kraj.alpha3Code &&
    !kodySasiadow.includes(p.alpha3Code)
  );

  if (poziomTrudnosci === "latwy") {

    // stolica
    if (kraj.capital) {
      dodajPytanie(
        pytania,
        "Jaka jest stolica państwa " + nazwa + "?",
        kraj.capital,
        wszystkieKraje.map(p => p.capital),
        "stolica"
      );
    }

    // flaga
    if (kraj.flags?.svg) {
      dodajPytanie(
        pytania,
        "Która flaga należy do państwa " + nazwa + "?",
        kraj.flags.svg,
        wszystkieKraje.map(p => p.flags?.svg),
        "flaga"
      );
    }

    // kontynent
    if (kontynenty.includes(kraj.region)) {
      dodajPytanie(
        pytania,
        "Na jakim kontynencie leży " + nazwa + "?",
        kraj.region,
        kontynenty,
        "kontynent"
      );
    }

    // waluta
    const walutyKraju = (kraj.currencies || [])
      .map(w => w.code);

    if (walutyKraju[0]) {
      const inneWaluty = wszystkieKraje
        .flatMap(p => p.currencies || [])
        .map(w => w.code)
        .filter(w => !walutyKraju.includes(w));

      dodajPytanie(
        pytania,
        "Jaka waluta obowiązuje w państwie " + nazwa + "?",
        walutyKraju[0],
        inneWaluty,
        "waluta"
      );
    }

    // język urzędowy
    const jezykiKraju = (kraj.languages || [])
      .map(j => j.iso639_1)
      .filter(j => j);

    if (jezykiKraju[0]) {
      const inneJezyki = wszystkieKraje
        .flatMap(p => p.languages || [])
        .map(j => j.iso639_1)
        .filter(j => j && !jezykiKraju.includes(j));

      dodajPytanie(
        pytania,
        "Który język jest urzędowy w państwie " + nazwa + "?",
        jezykiKraju[0],
        inneJezyki,
        "jezyk"
      );
    }

    // sąsiednie państwo
    if (sasiedzi.length > 0) {
      const poprawna = nazwaPanstwaPoPolsku(sasiedzi[0]);

      dodajPytanie(
        pytania,
        "Które państwo graniczy z państwem " + nazwa + "?",
        poprawna,
        nieSasiedzi.map(p => nazwaPanstwaPoPolsku(p)),
        "panstwo"
      );
    }

 
    // podregion 
    if (kraj.subregion) {
      const podregiony = wszystkieKraje
        .filter(p => p.region === kraj.region)
        .map(p => p.subregion)
        .filter(p => p);

      dodajPytanie(
        pytania,
        "Do jakiego podregionu geograficznego należy " + nazwa + "?",
        kraj.subregion,
        podregiony,
        "podregion"
      );
    }

    // oryginalna nazwa państwa
    if (
      kraj.nativeName &&
      kraj.nativeName.toLocaleLowerCase("pl") !== nazwa.toLocaleLowerCase("pl")
    ) {
      dodajPytanie(
        pytania,
        "Jaka jest rodzima nazwa państwa " + nazwa + "?",
        kraj.nativeName,
        wszystkieKraje.map(p => p.nativeName),
        "nazwaRodzima"
      );
    }



  } else if (poziomTrudnosci === "sredni") {

    // liczba sąsiadów
    if (kraj.borders) {
      dodajPytanie(
        pytania,
        "Z iloma państwami graniczy " + nazwa + "?",
        kodySasiadow.length,
        inneLiczby(kodySasiadow.length),
        "liczba"
      );
    }

    // państwo, które nie graniczy
    if (sasiedzi.length >= 3 && nieSasiedzi.length > 0) {
      const obcyZRegionu = nieSasiedzi.filter(p =>
        p.region === kraj.region
      );

      const obcy = obcyZRegionu[0] || nieSasiedzi[0];
      const poprawna = nazwaPanstwaPoPolsku(obcy);

      dodajPytanie(
        pytania,
        "Które państwo NIE graniczy z państwem " + nazwa + "?",
        poprawna,
        sasiedzi.map(p => nazwaPanstwaPoPolsku(p)),
        "panstwo"
      );
    }

    // powierzchnia
    if (kraj.area > 0) {
      dodajPytanie(
        pytania,
        "Jaką powierzchnię ma " + nazwa + " według danych API?",
        kraj.area,
        inneLiczby(kraj.area),
        "powierzchnia"
      );
    }

    // liczba mieszkańców
    if (kraj.population > 0) {
      dodajPytanie(
        pytania,
        "Ilu mieszkańców ma " + nazwa + " według danych API?",
        kraj.population,
        inneLiczby(kraj.population),
        "ludnosc"
      );
    }

    // numer kierunkowy
    const kierunkowy = kraj.callingCodes?.[0];

    if (kierunkowy) {
      dodajPytanie(
        pytania,
        "Jaki jest numer kierunkowy państwa " + nazwa + "?",
        kierunkowy,
        wszystkieKraje.map(p => p.callingCodes?.[0]),
        "kierunkowy"
      );
    }


    // najbardziej zaludniony sasiedni kraj
    const sasiedziPopulacja = sasiedzi
      .filter(p => p.population > 0)
      .sort((a, b) => b.population - a.population);

    if (
      sasiedziPopulacja.length >= 4 &&
      sasiedziPopulacja[0].population > sasiedziPopulacja[1].population
    ) {
      dodajPytanie(
        pytania,
        "Który sąsiad państwa " + nazwa + " ma najwięcej mieszkańców?",
        nazwaPanstwaPoPolsku(sasiedziPopulacja[0]),
        sasiedziPopulacja
          .slice(1)
          .map(p => nazwaPanstwaPoPolsku(p)),
        "panstwo"
      );
    }

    // państwo o większej powierzchni
    const wieksze = wszystkieKraje.filter(p => p.area > kraj.area);

    const mniejsze = wszystkieKraje.filter(p =>
      p.area > 0 && p.area < kraj.area
    );

    if (kraj.area > 0 && wieksze.length > 0) {
      dodajPytanie(
        pytania,
        "Które państwo ma większą powierzchnię niż " + nazwa + "?",
        nazwaPanstwaPoPolsku(wieksze[0]),
        mniejsze.map(p => nazwaPanstwaPoPolsku(p)),
        "panstwo"
      );
    }

    // strefa czasowa
    if (kraj.timezones?.length > 0) {
      const inneStrefy = wszystkieKraje
        .flatMap(p => p.timezones || [])
        .filter(t => !kraj.timezones.includes(t));

      dodajPytanie(
        pytania,
        "Która strefa czasowa obowiązuje w państwie " + nazwa + "?",
        kraj.timezones[0],
        inneStrefy,
        "strefa"
      );
    }

  } else if (poziomTrudnosci === "trudny") {

    // 3 państwa sąsiadujące
    const obcyZRegionu = nieSasiedzi.filter(p =>
      p.region === kraj.region
    );

    if (sasiedzi.length >= 3 && obcyZRegionu.length >= 3) {
      const poprawna = sasiedzi
        .slice(0, 3)
        .map(p => nazwaPanstwaPoPolsku(p))
        .sort()
        .join(", ");

      const bledne = obcyZRegionu.slice(0, 3).map(p =>
        [
          nazwaPanstwaPoPolsku(sasiedzi[0]),
          nazwaPanstwaPoPolsku(sasiedzi[1]),
          nazwaPanstwaPoPolsku(p)
        ].sort().join(", ")
      );

      dodajPytanie(
        pytania,
        "Który zestaw zawiera tylko państwa graniczące z państwem " + nazwa + "?",
        poprawna,
        bledne,
        "zestaw"
      );
    }

    // gęstość zaludnienia
    if (kraj.population > 0 && kraj.area > 0) {
      const gestosc = Math.round(kraj.population / kraj.area);

      dodajPytanie(
        pytania,
        "Ile wynosi gęstość zaludnienia państwa " + nazwa + " (w zaokrągleniu)?",
        gestosc,
        inneLiczby(gestosc),
        "gestosc"
      );
    }

    // liczba stref czasowych
    if (kraj.timezones?.length > 0) {
      const liczba = kraj.timezones.length;

      dodajPytanie(
        pytania,
        "Ile stref czasowych obejmuje państwo " + nazwa + "?",
        liczba,
        inneLiczby(liczba),
        "liczba"
      );
    }

 
  }

  // losowa kolejnosc pytan
  return pytania.sort(() => Math.random() - 0.5);
}
