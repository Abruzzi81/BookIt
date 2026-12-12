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

## 4. Zakres docelowy – MVP (Cały projekt)

Docelowa pierwsza wersja aplikacji (Minimum Viable Product) zakłada realizację następujących funkcjonalności:

1. Wyświetlanie listy dostępnych usług wraz z cenami i przewidywanym czasem trwania.
2. Możliwość wyboru dnia i sprawdzania dostępnych terminów.
3. Rezerwowanie wizyt za pomocą formularza z zapisem danych klienta.
4. Blokowanie zajętych terminów w celu uniknięcia podwójnych rezerwacji.
5. Wyświetlanie potwierdzenia utworzenia rezerwacji.
6. Panel administratora umożliwiający przeglądanie wizyt i anulowanie rezerwacji.

### Planowany rozwój po MVP

- Zarządzanie listą usług i ich cenami z poziomu panelu.
- Rozbudowany interfejs mobilny.

## 5. Organizacja pracy

Projekt realizowany jest w metodyce **Scrum**, z podziałem prac na sprinty i zarządzaniem zadaniami w **Jira**.

---

## Aktualny postęp prac: Sprint 1

> **Status:** Wersja demonstracyjna katalogu usług. Pełny przepływ rezerwacji z MVP jest w trakcie realizacji w kolejnych sprintach.

### Zrealizowano w Sprincie 1

- **SCRUM-6:** Szkielet aplikacji (React + Vite), strona startowa oraz struktura katalogów.
- **SCRUM-7:** Komponent listy usług (`ServiceList`) z nazwami, cenami i czasem trwania (dane przykładowe w `src/data/services.js`).
- Wyszukiwarka lokalnej listy usług oraz podstawowy układ responsywny.

### Poza zakresem Sprintu 1 (planowane na kolejne sprinty)

- Formularz rezerwacji wizyty i wybór terminu w kalendarzu.
- Rejestracja i logowanie użytkowników (przycisk rejestracji jest celowo nieaktywny).
- Panel administratora oraz trwały zapis w bazie danych.

*(Uwaga: widoczne w aplikacji ceny i czasy są danymi przykładowymi. Przykładowa rezerwacja stolika kosztuje 0 zł i nie obejmuje posiłku).*

---

## Uruchomienie i struktura projektu

### Wymagania i instalacja

Wymagany **Node.js** (zalecana wersja 22 LTS) oraz **npm**.

1. Otwórz folder `BookIt` w terminalu lub VS Code.
2. Zainstaluj zależności: `npm install`
3. Uruchom serwer deweloperski: `npm run dev`
4. Otwórz adres podany w terminalu (domyślnie `http://localhost:5173`).

Aby zbudować wersję produkcyjną, wykonaj `npm run build`.

### Struktura katalogów

- `src/main.jsx` – punkt wejścia aplikacji.
- `src/App.jsx` – strona główna i logika wyszukiwania.
- `src/components/ServiceList.jsx` – komponent renderujący karty usług.
- `src/data/services.js` – przykładowe dane usług.
- `src/style.css` – arkusz stylów aplikacji.

### Lista kontrolna (Sprint 1)

- [ ] Aplikacja uruchamia się poprawnie i wyświetla trzy karty usług.
- [ ] Każda karta zawiera poprawną nazwę, cenę i czas trwania.
- [ ] Wyszukanie frazy „barber” filtruje listę, a wyczyszczenie pola przywraca wszystkie usługi.
- [ ] Wyszukanie nieistniejącej usługi wyświetla stosowny komunikat.
- [ ] Po zmniejszeniu szerokości okna karty układają się jedna pod drugą.
