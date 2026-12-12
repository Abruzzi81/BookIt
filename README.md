<<<<<<< HEAD
# BookIt

Pierwsza wersja aplikacji do rezerwacji usług online – Sprint 1.

## Uruchomienie

Wymagany Node.js (zalecana wersja 22 LTS) i npm.

1. Otwórz folder BookIt w terminalu lub VS Code.
2. Wykonaj `npm install`.
3. Wykonaj `npm run dev`.
4. Otwórz adres podany w terminalu (zwykle http://localhost:5173).

Aby przygotować wersję produkcyjną, wykonaj `npm run build`.

## Zakres sprintu

- SCRUM-6: szkielet React + Vite, strona startowa, struktura katalogów.
- SCRUM-7: komponent listy usług z nazwami, cenami i czasem trwania. Dane przykładowe są przechowywane w `src/data/services.js`.
- Proste wyszukiwanie lokalnej listy usług oraz układ dostosowany do szerokości ekranu, zgodnie ze wzorem klienta.

Przykładowe ceny i czasy nie są rzeczywistą ofertą. Rezerwacja stolika kosztuje przykładowo 0 zł (nie obejmuje posiłku). Rejestracja jest celowo nieaktywna. Rezerwacje, baza danych, konta, kalendarz i panel administracyjny pozostają poza zakresem.

## Struktura

- `src/main.jsx` – punkt wejścia aplikacji.
- `src/App.jsx` – strona główna i wyszukiwanie.
- `src/components/ServiceList.jsx` – komponent kart usług.
- `src/data/services.js` – dane usług.
- `src/style.css` – wygląd strony.

## Sprawdzenie przed oddaniem

1. Uruchom aplikację i sprawdź, czy są widoczne trzy karty.
2. Zweryfikuj nazwę, cenę i czas każdej usługi.
3. Wyszukaj „barber”, a następnie wyświetl wszystkie usługi.
4. Wyszukaj nieistniejącą usługę i sprawdź komunikat.
5. Zmniejsz szerokość okna – karty powinny wyświetlać się jedna pod drugą.
=======
# BookIt
>>>>>>> 68f4a717d75929547b49e803a3e2bbebb5f81e26
