

Ta aplikacja to quiz dotyczący róznych państw.

Użytkownik wybiera państwo i poziom trudności i musi odpowiedzieć na pytania dotyczące wybranego kraju. Liczba pytań zależy od wybranego poziomu trudności oraz dostępnych danych o danym państwie(pobrancyh z API). Po zakończeniu quizu użytkownik otrzymuje wynik, który zostaje zapisany w historii wyników.


## Funkcje: 

### Plik StronaGlowna.jsx ###

- `StronaGlowna()` - główny komponent strony startowej. Wyświetla wyszukiwarkę, listę państw i wybór poziomu trudności.
- `pobierzKraje()` - pobiera dane państw z API i obsługuje ewentualne błędy pobierania.
- `rozpocznijQuiz()` - przechodzi do quizu i przekazuje wybrane państwo, poziom trudności oraz listę państw.

### Plik Quiz.jsx ###

- `Quiz()` - główny komponent odpowiadający za quiz.
- `tekstOdpowiedzi()` - dostosowuje sposób wyświetlania odpowiedzi(np. polskie nazwy, flagi i jednostki)
- `klasaOdpowiedzi()` - nadaje klasę CSS odpowiedzi, aby oznaczyć ją jako poprawną lub błędną.
- `sprawdzOdpowiedz()` - sprawdza zaznaczoną odpowiedź i dodaje punkt, jeśli jest poprawna.
- `nastepnePytanie()` - przechodzi do następnego pytania lub kończy quiz, zapisuje wynik w historii i otwiera stronę wyników.

### Plik pytania.jsx ###

- `generujPytania()` - generuje pytania na podstawie wybranego państwa i poziomu trudności.
- `losujOdpowiedzi()` - wybiera i losuje kolejność 4 odpowiedzi.
- `dodajPytanie()` - dodaje pytanie do listy, jeśli udało się przygotować odpowiednią ilość odpowiedzi (4).
- `inneLiczby()` - przygotowuje dodatkowe błedne odpowiedzi do pytań z liczbami.

### Plik tlumaczenia.jsx ###

- `nazwaPanstwaPoPolsku()` - tłumaczy nazwę państwa na język polski.
- `nazwaStolicyPoPolsku()` - tłumaczy nazwę stolicy na język polski.
- `nazwaKontynentuPoPolsku()` - tłumaczy nazwę kontynentu.
- `nazwaWalutyPoPolsku()` - tłumaczy nazwę waluty.
- `nazwaJezykaPoPolsku()` - tłumaczy nazwę języka.
- `nazwaPodregionuPoPolsku()` - tłumaczy nazwę podregionu.

## Instalacja i uruchomienie 

Aby uruchomić projekt lokalnie:

1. Pobierz repozytorium z GitHuba.
2. Otwórz folder projektu w Visual Studio Code.
3. Upewnij się, że masz zainstalowane Node.js i npm, jeśli  nie pobierz potrzebne rzeczy. 
4. Otwórz terminal w głównym folderze projektu.
5. Uruchom aplikację poleceniem:

    ```bash
    npm run dev
    ```

6. Otwórz adres wyświetlony w terminalu.

Projekt nie wymaga dodatkowej konfiguracji.

Aby otworzyć wersję online aplikacji wejdź w link: 
###      projekt-aplikacja-react.vercel.app ###

## Struktura folderów 
```text
src/
├── components/
│   ├── KartaKraju.jsx
│   ├── Layout.jsx
│   ├── Nawigacja.jsx
│   └── Stopka.jsx
├── pages/
│   ├── StronaGlowna.jsx
│   ├── Quiz.jsx
│   ├── Wyniki.jsx
│   └── Historia.jsx
├── utils/
│   ├── pytania.jsx
│   └── tlumaczenia.jsx
├── App.css
└── main.jsx
```

## Technologie i biblioteki 

- **React** - tworzenie komponentów i zarządzanie stanem aplikacji.
- **React Router** - przechodzenie między podstronami.
- **JSX** - logika aplikacji i wyświetlanie elementów.
- **CSS** - wygląd strony i responsywność.
- **API** - pobieranie informacji o państwach.
- **localStorage** - zapisywanie historii wyników w przeglądarce.

### Wykorzystane API ###

Aplikacja pobiera dane z API:

https://countries.dev/countries

API udostępnia informacje o państwach(np. nazwy, flagi, stolice, powierzchnia, liczba mieszkańców, waluty, języki, sąsiednie państwa)

Aplikacja nie wymaga klucza API.

## Link do wersji online 
```text
projekt-aplikacja-react.vercel.app
```
## Schemat komponentów 
```text
main.jsx
└── Layout.jsx
    ├── Nawigacja.jsx
    ├── Outlet (aktualna podstrona)
    │   ├── StronaGlowna.jsx
    │   │   └── KartaKraju.jsx
    │   ├── Quiz.jsx
    │   ├── Wyniki.jsx
    │   └── Historia.jsx
    └── Stopka.jsx
```
## Opis najważniejszych plików (ich funkcji)

- `Layout.jsx` - wspólny układ strony z nawigacją i stopką.
- `Nawigacja.jsx` - linki do poszczególnych podstron.
- `Stopka.jsx` - stopka aplikacji.
- `StronaGlowna.jsx` - pobieranie państw, wyszukiwarka i wybór poziomu trudności.
- `Quiz.jsx` - obsługa logiki pytań, odpowiedzi i punktacji.
- `Wyniki.jsx` - wyświetlanie końcowego wyniku.
- `Historia.jsx` - historia wyników, filtrowanie i statystyki.
- `pytania.jsx` - generowanie pytań i losowanie odpowiedzi.
- `tlumaczenia.jsx` - tłumaczenie wybranych nazw na język polski.
- `KartaKraju()` - wyświetla informacje o pojedynczym państwie i przycisk jego wyboru.


## Najtrudniejsze elementy  

Jednym z trudniejszych elementów było dla mnie stworzenie generatora pytań.

Chciałem żeby pytania rózniły sie w zależności od wybranego poziomu trudności.
Nie wszystkie państwa mają jednak komplet danych np. niektóre nie posiadają sąsiadów (ponieważ są wyspą).
Dlatego generator sprawdza dostępność danych i tworzy pytania tylko wtedy, gdy możliwe jest przygotowanie 4 odpowiedzi.

## Możliwe ulepszenia w przyszłości 

- Zapisywanie postępu rozpoczętego quizu.
- Dodanie większej liczby pytań.
- Możliwość logowania i przechowywania wyników na koncie użytkownika.
