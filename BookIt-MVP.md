# BookIt — opis i zakres MVP

## Zakres MVP

| Funkcja | Jak działa |
| --- | --- |
| Wyszukiwanie | Na stronie głównej jest jedno pole. Użytkownik wpisuje nazwę usługi lub miejsca, np. „stolik”, „barber” albo „masaż”. Wyszukiwarka obejmuje wszystkie dostępne miasta. |
| Polecane miejsca | Na dole strony można przełączyć Kraków, Warszawę lub Wrocław. W każdej dostępnej kategorii pojawia się najwyżej oceniane miejsce. Przy równej ocenie decyduje liczba opinii. |
| Profil miejsca | Tabela pokazuje dostępne opcje, ich ceny lub informację o bezpłatnej rezerwacji oraz czas. Każde miejsce ma własny zestaw opcji. |
| Wybór opcji | Przycisk „Wybierz” pokazuje podsumowanie danego wiersza. |

Prototyp kończy ścieżkę na wyborze opcji. Miejsca, ceny i oceny są przykładowe, a formularz rejestracji jest demonstracyjny. Wybór terminu, potwierdzanie rezerwacji i płatności to propozycje na kolejne etapy.

## Kryteria odbioru

- [ ] Zapytanie „stolik” pokazuje miejsca, które oferują rezerwację stolika.
- [ ] Zapytanie „basen” wyświetla komunikat o braku wyników na danych demonstracyjnych.
- [ ] Kliknięcie Warszawy zmienia polecane miejsca na warszawskie i zachowuje bieżące wyniki wyszukiwania.
- [ ] W każdej dostępnej kategorii sekcja poleceń pokazuje jedno miejsce z najwyższą oceną w wybranym mieście.
- [ ] Tabela wyświetla dostępne opcje konkretnego miejsca wraz z ceną lub informacją o bezpłatnej rezerwacji i czasem.
- [ ] Po kliknięciu „Wybierz” podsumowanie odpowiada danym z wybranego wiersza.
