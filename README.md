# Forum

## Opis projektu
Forum internetowe do zamieszczania postów na każdy temat. Aplikacja posiada system logowania, dodawania, edytowania i usuwania postów oraz przeglądanie porfilów innych użytkowników.

## Funkcjonalności
- Rejestracja i logowanie użytkownika (z walidacją wieku, nazwy użytkownika i hasła)
- Dodawanie, edycja i usuwanie postów
- Przeglądanie postów i profilów innych użytkowników
- Sortowanie postów według daty i autora
- Własne strony błędów i obsługa wyjątków

## Instrukcja instalacji i uruchomienia
1. Sklonuj repozytorium:
   ```
   git clone <adres repozytorium>
   ```
2. Zainstaluj zależności:
   ```
   npm install
   ```
3. Uruchom bazę danych MongoDB (instrukcje w docker.txt):
   ```
   docker run -d --name mongo -p 27017:27017 mongo
   ```
4. Uruchom aplikację:
   ```
   npm start
   ```
5. Otwórz w przeglądarce: [http://localhost:3000](http://localhost:3000)

## Lista endpointów
- `GET /` – strona główna, lista postów
- `GET /register` – formularz rejestracji
- `POST /register` – rejestracja użytkownika
- `GET /login` – formularz logowania
- `POST /login` – logowanie użytkownika
- `GET /logout` – wylogowanie
- `GET /new` – formularz dodawania posta
- `POST /new` – dodanie posta
- `GET /:id/edit` – formularz edycji posta
- `POST /:id/edit` – edycja posta
- `POST /:id/delete` – usunięcie posta
- `GET /:username/profile` - profil użytkownika

## Technologie
- Node.js
- Express.js
- MongoDB
- EJS
- CSS

## Autorzy
- Michał Griszek
