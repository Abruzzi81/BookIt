# BookIt – Aplikacja do rezerwacji wizyt online

## 1. Opis projektu

BookIt to aplikacja webowa służąca do obsługi rezerwacji wizyt online. Umożliwia klientom przeglądanie dostępnych usług, sprawdzanie wolnych terminów oraz rezerwowanie wizyt bez konieczności kontaktowania się telefonicznie z firmą.

Aplikacja skierowana jest przede wszystkim do małych firm usługowych, takich jak salony fryzjerskie i barbershopy.

## 2. Problem biznesowy

Małe firmy usługowe często przyjmują rezerwacje telefonicznie lub za pośrednictwem wiadomości. Takie rozwiązanie utrudnia zarządzanie grafikiem, zajmuje czas pracownikom i zwiększa ryzyko pomyłek oraz podwójnych rezerwacji.

BookIt ma na celu uproszczenie tego procesu poprzez przeniesienie rezerwacji do jednej aplikacji internetowej.

## 3. Użytkownicy aplikacji

- **Klienci** – mogą przeglądać dostępne usługi, sprawdzać wolne terminy i samodzielnie rezerwować wizyty.
- **Administratorzy** – mogą przeglądać listę rezerwacji, zarządzać wizytami i anulować nieaktualne rezerwacje.

## 4. Główne funkcjonalności – MVP

Pierwsza wersja aplikacji (Minimum Viable Product) zakłada realizację następujących funkcjonalności:

1. Wyświetlanie listy dostępnych usług wraz z cenami i przewidywanym czasem trwania.
2. Możliwość wyboru dnia i sprawdzania dostępnych terminów.
3. Rezerwowanie wizyt za pomocą formularza z zapisem danych klienta.
4. Blokowanie zajętych terminów w celu uniknięcia podwójnych rezerwacji.
5. Wyświetlanie potwierdzenia utworzenia rezerwacji.
6. Panel administratora umożliwiający przeglądanie wizyt i anulowanie rezerwacji.

## 5. Planowany rozwój aplikacji

W kolejnych etapach projektu przewidziane są dodatkowe funkcjonalności:

- Zarządzanie listą usług i ich cenami.
- Responsywny interfejs dostosowany do urządzeń mobilnych.

## 6. Cel projektu

Celem projektu jest stworzenie prostej i intuicyjnej aplikacji, która usprawni proces umawiania wizyt, ułatwi klientom dostęp do usług oraz pozwoli małym firmom lepiej zarządzać rezerwacjami.

Projekt realizowany jest z wykorzystaniem metodyki Scrum, z podziałem prac na sprinty i zarządzaniem zadaniami w Jira.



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


