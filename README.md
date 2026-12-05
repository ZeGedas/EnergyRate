# EnergyRate

**Energetinių gėrimų katalogo ir atsiliepimų saityno sistema**

**Viešai pasiekiama sistema:** [EnergyRate](https://energyrate.vercel.app/)

## 1. Sprendžiamo uždavinio aprašymas

### 1.1. Sistemos paskirtis

„EnergyRate“ – sistema, skirta energetinių gėrimų mėgėjams dalytis nuomone apie gėrimus, atrasti naujus produktus ir susipažinti su kitų naudotojų patirtimi.

Sistema leidžia naudotojams:

- Peržiūrėti gamintojų katalogą ir jų produktus.
- Skaityti kitų naudotojų atsiliepimus.
- Kurti, redaguoti ir šalinti savo atsiliepimus.
- Palyginti gėrimus pagal jų įvertinimus.

Administratoriai gali valdyti gamintojų bei gėrimų katalogą ir šalinti netinkamą turinį. Sistema taip pat apskaičiuoja vidutinį gėrimo įvertinimą pagal naudotojų atsiliepimus.

### 1.2. Taikomosios srities hierarchija

```text
Gamintojas
    └── Gėrimas
          └── Atsiliepimas
```

### 1.3. Naudotojų rolės

| Rolė | Galimybės |
|---|---|
| Svečias (Guest) | Peržiūrėti gamintojus, gėrimus ir atsiliepimus. Privalo būti prisijungęs. |
| Narys (Member) | Atlikti svečio veiksmus, kurti, redaguoti ir šalinti savo atsiliepimus. |
| Administratorius (Admin) | Valdyti gamintojus ir gėrimus, peržiūrėti turinį ir šalinti bet kurio naudotojo atsiliepimus. |

Visos trys rolės yra autentifikuoti naudotojai. Neprisijungęs naudotojas negali pasiekti apsaugotų API endpointų.

### 1.4. Funkciniai reikalavimai

1. Sistema leidžia naudotojams registruotis ir prisijungti.
2. Sistema palaiko tris naudotojų roles: Guest, Member ir Admin.
3. Administratorius gali kurti, peržiūrėti, redaguoti ir šalinti gamintojus.
4. Administratorius gali valdyti konkretaus gamintojo gėrimus.
5. Prisijungęs naudotojas gali peržiūrėti gamintojų, gėrimų ir atsiliepimų sąrašus bei atskirus įrašus.
6. Narys gali palikti gėrimo atsiliepimą su įvertinimu nuo 1 iki 5 ir komentaru.
7. Narys gali redaguoti ir šalinti tik savo atsiliepimus.
8. Administratorius gali šalinti bet kurio naudotojo atsiliepimus.
9. Vienas narys gali palikti tik vieną atsiliepimą apie tą patį gėrimą.
10. Sistema apskaičiuoja gėrimo vidutinį įvertinimą.
11. Tikrinamas įvestų duomenų teisingumas: įvertinimas turi būti nuo 1 iki 5, kofeino kiekis negali būti neigiamas, o privalomi laukai turi būti užpildyti.
12. Palaikomi hierarchiniai metodai, leidžiantys gauti konkretaus gamintojo gėrimus ir konkretaus gėrimo atsiliepimus.
13. Užtikrinama, kad prie apsaugotų endpointų negalėtų prieiti neprisijungę arba atitinkamų teisių neturintys naudotojai.

14. Sistema suteikia grafinę naudotojo sąsają visoms API operacijoms pagal naudotojo rolę.
15. Palaikomas sąrašų filtravimas ir puslapiavimas.
16. Administratorius gali priskirti gamintojams ir gėrimams nuotraukas pagal HTTPS adresą, keisti jų mastelį, poziciją ir fono spalvą.
17. Naudotojo sąsaja prisitaiko prie skirtingų ekranų dydžių.

## 2. Pasirinktos technologijos

| Technologija | Paskirtis ir pasirinkimo priežastis |
|---|---|
| **ASP.NET Core Web API (.NET 10, C#)** | REST API kūrimui, maršrutizavimui ir autentifikavimo bei autorizacijos mechanizmų integracijai. |
| **PostgreSQL** | Atvirojo kodo reliacinė duomenų bazė sistemos duomenims saugoti. |
| **Entity Framework Core** | Darbui su duomenų baze per C# objektus ir duomenų bazės migracijoms valdyti. |
| **JWT** | Žetonais pagrįstai naudotojų autentifikacijai ir autorizacijai. |
| **BCrypt.Net-Next** | Slaptažodžių maišoms generuoti ir slaptažodžiams saugiai tikrinti. |
| **Postman** | API metodų testavimui, HTTP užklausų siuntimui ir automatizuotiems testų rinkiniams vykdyti. |
| **React** | Interaktyviai, komponentais pagrįstai naudotojo sąsajai kurti. |
| **Vite** | Frontend kūrimo aplinkai ir produkcijos versijai kompiliuoti. |
| **JavaScript ir CSS** | Sąsajos logikai, stiliams, animacijoms ir adaptyviam dizainui realizuoti. |
| **React Router** | Navigacijai tarp puslapių ir apsaugotiems maršrutams realizuoti. |
| **Axios** | HTTP užklausoms į REST API siųsti ir žetonų atnaujinimui valdyti. |
| **Lucide React, Inter, React Hot Toast** | SVG ikonoms, šriftui ir naudotojo pranešimams realizuoti. |
| **Microsoft Azure** | Backend ir PostgreSQL duomenų bazei talpinti. |
| **Vercel** | Frontend aplikacijai talpinti. |
| **GitHub** | Programiniam kodui ir versijoms saugoti. |

## 3. Sistemos architektūra

Pagrindiniai sistemos komponentai:

- **Frontend:** React, Vite ir CSS.
- **Backend:** ASP.NET Core Web API.
- **Duomenų bazė:** PostgreSQL.
- **ORM:** Entity Framework Core.
- **Autentifikacija ir autorizacija:** JWT, rolėmis ir naudotojo ID pagrįsta prieigos kontrolė.
- **Slaptažodžių apsauga:** BCrypt.Net-Next.
- **Testavimas:** Postman.

Sistema sukurta taikant REST architektūros principus. API priima HTTP užklausas, apdoroja duomenis ir grąžina JSON formato atsakymus.

Frontend su backend bendrauja HTTPS užklausomis, naudodamas JSON formatą ir JWT autentifikaciją. Backend prieigą iš frontend domeno reguliuoja CORS politika.

```text
Naudotojo naršyklė
    ↕
React frontend (Vercel)
    ↕ HTTPS / JSON / JWT
ASP.NET Core Web API (Azure App Service)
    ↕ Entity Framework Core / Npgsql
PostgreSQL (Azure Database for PostgreSQL)
```

## 4. Autentifikacija ir autorizacija

### 4.1. JWT autentifikacija

Naudotojų autentifikacija įgyvendinta naudojant JWT (JSON Web Token).

Prisijungusiam naudotojui išduodami du žetonai:

- **Access Token** – trumpesnės galiojimo trukmės žetonas, naudojamas prieigai prie apsaugotų API endpointų.
- **Refresh Token** – ilgesnės galiojimo trukmės žetonas, naudojamas naujam Access Token gauti.

Access Token saugoma naudotojo identifikavimo informacija ir jo rolė. Tai leidžia API patikrinti, kas siunčia užklausą ir kokius veiksmus jam leidžiama atlikti.

Refresh Token duomenų bazėje saugomas ne atviru tekstu, o jo SHA-256 maišos reikšme. Atnaujinant žetonus naudojama jų rotacija – panaudotas Refresh Token pakeičiamas nauju.

### 4.2. Atsijungimas ir žetonų panaikinimas

Atsijungimo metu panaikinamas naudotojo Refresh Token ir atnaujinama jo `TokenVersion` reikšmė.

Access Token tikrinimo metu ši reikšmė palyginama su duomenų bazėje saugoma reikšme. Jei jos nesutampa, žetonas laikomas negaliojančiu.

Tokiu būdu atsijungus panaikinamas ne tik Refresh Token galiojimas, bet ir visi anksčiau išduoti to naudotojo Access Token.

### 4.3. Prieigos kontrolė

API naudoja rolėmis pagrįstą autorizaciją. Neprisijungusiam naudotojui grąžinamas `401 Unauthorized`, o prisijungusiam naudotojui, neturinčiam reikiamų teisių, – `403 Forbidden`.

| Veiksmas | Guest | Member | Admin |
|---|:---:|:---:|:---:|
| Peržiūrėti gamintojus, gėrimus ir atsiliepimus | ✓ | ✓ | ✓ |
| Kurti gamintojus | ✗ | ✗ | ✓ |
| Redaguoti gamintojus | ✗ | ✗ | ✓ |
| Šalinti gamintojus | ✗ | ✗ | ✓ |
| Kurti gėrimus | ✗ | ✗ | ✓ |
| Redaguoti gėrimus | ✗ | ✗ | ✓ |
| Šalinti gėrimus | ✗ | ✗ | ✓ |
| Kurti atsiliepimus | ✗ | ✓ | ✗ |
| Redaguoti savo atsiliepimus | ✗ | ✓ | ✗ |
| Šalinti savo atsiliepimus | ✗ | ✓ | ✓ |
| Šalinti kitų naudotojų atsiliepimus | ✗ | ✗ | ✓ |

Narys gali keisti arba šalinti tik jam priklausančius atsiliepimus. Administratorius gali šalinti visų naudotojų atsiliepimus.

## 5. Pagrindiniai API endpointai

### 5.1. Autentifikacija

| Metodas | Endpointas | Paskirtis |
|---|---|---|
| `POST` | `/api/auth/register` | Naujo naudotojo registracija |
| `POST` | `/api/auth/login` | Prisijungimas |
| `POST` | `/api/auth/refresh` | Access Token atnaujinimas |
| `POST` | `/api/auth/logout` | Atsijungimas ir žetonų panaikinimas |

Registruojantis sukuriamas Member rolės naudotojas. Kitos rolės priskiriamos atskirai.

### 5.2. Gamintojai

| Metodas | Endpointas | Paskirtis |
|---|---|---|
| `GET` | `/api/brands` | Gamintojų sąrašas |
| `GET` | `/api/brands/{id}` | Konkretaus gamintojo informacija |
| `POST` | `/api/brands` | Gamintojo sukūrimas |
| `PUT` | `/api/brands/{id}` | Gamintojo redagavimas |
| `DELETE` | `/api/brands/{id}` | Gamintojo pašalinimas |

### 5.3. Gėrimai

| Metodas | Endpointas | Paskirtis |
|---|---|---|
| `GET` | `/api/brands/{brandId}/drinks` | Gamintojo gėrimų sąrašas |
| `GET` | `/api/brands/{brandId}/drinks/{drinkId}` | Konkretaus gėrimo informacija |
| `POST` | `/api/brands/{brandId}/drinks` | Gėrimo sukūrimas |
| `PUT` | `/api/brands/{brandId}/drinks/{drinkId}` | Gėrimo redagavimas |
| `DELETE` | `/api/brands/{brandId}/drinks/{drinkId}` | Gėrimo pašalinimas |

### 5.4. Atsiliepimai

| Metodas | Endpointas | Paskirtis |
|---|---|---|
| `GET` | `/api/brands/{brandId}/drinks/{drinkId}/reviews` | Gėrimo atsiliepimų sąrašas |
| `GET` | `/api/brands/{brandId}/drinks/{drinkId}/reviews/{reviewId}` | Konkretaus atsiliepimo informacija |
| `POST` | `/api/brands/{brandId}/drinks/{drinkId}/reviews` | Atsiliepimo sukūrimas |
| `PUT` | `/api/brands/{brandId}/drinks/{drinkId}/reviews/{reviewId}` | Atsiliepimo redagavimas |
| `DELETE` | `/api/brands/{brandId}/drinks/{drinkId}/reviews/{reviewId}` | Atsiliepimo pašalinimas |

Visiems GET endpointams taip pat reikalingas galiojantis Access Token.

## 6. Testavimas

API testuojamas naudojant Postman. Projekte parengtas automatizuotų testų rinkinys, apimantis autentifikaciją, autorizaciją ir pagrindines CRUD operacijas.

Testavimo metu tikrinama:

- Sėkminga ir nesėkminga registracija bei prisijungimas.
- Access Token ir Refresh Token išdavimas bei atnaujinimas.
- Refresh Token rotacija ir ankstesnio žetono negaliojimas.
- Atsijungimas ir abiejų žetonų panaikinimas.
- Prieigos kontrolė pagal naudotojo roles.
- Neprisijungusio naudotojo prieigos blokavimas (`401 Unauthorized`).
- Nepakankamas naudotojo teisių lygis (`403 Forbidden`).
- Gamintojų, gėrimų ir atsiliepimų kūrimas, redagavimas bei šalinimas.
- Atsiliepimų savininko tikrinimas.
- Neegzistuojančių išteklių apdorojimas (`404 Not Found`).
- Netinkamų arba pasikartojančių duomenų validacija (`400`, `409`, `422`, priklausomai nuo situacijos).

Testų rinkinyje naudojami atskiri Guest, Member ir Admin naudotojai. Kolekcijos užklausos vykdomos nustatyta tvarka naudojant Postman Collection Runner.

### 6.1. Frontend testavimas

Naudotojo sąsaja testuojama naršyklėje, tikrinant prisijungimą, registraciją, atsijungimą, žetonų atnaujinimą, CRUD operacijas pagal roles, filtravimą, puslapiavimą ir adaptyvų dizainą. Viešai publikuotos sistemos veikimas patikrintas po frontend ir backend publikavimo.

## 7. Paleidimas

### 7.1. Backend reikalavimai

- Įdiegtas .NET 10 SDK.
- PostgreSQL duomenų bazė.
- Visual Studio 2022 su tinkamais .NET įrankiais arba kita suderinama kūrimo aplinka.
- Entity Framework Core CLI įrankis (`dotnet-ef`).

### 7.2. Backend paleidimo veiksmai

1. Atsisiųsk arba klonuok projekto saugyklą.
2. Atidaryk `EnergyRate.slnx` arba `EnergyRate.csproj`.
3. Sukurk PostgreSQL duomenų bazę.
4. Sukonfigūruok `ConnectionStrings:Default` prisijungimo eilutę naudodamas vietinę konfigūraciją arba User Secrets.
5. Sukonfigūruok JWT nustatymus, įskaitant slaptąjį raktą. Slaptojo rakto nereikėtų laikyti viešai prieinamame konfigūracijos faile.
6. Atkurk projekto priklausomybes:

   ```bash
   dotnet restore
   ```

7. Jei projekte yra Entity Framework Core migracijos, pritaikyk jas:

   ```bash
   dotnet ef database update
   ```

8. Paleisk projektą:

   ```bash
   dotnet run --launch-profile https
   ```

9. Jei įjungta `Development` aplinka ir sukonfigūruotas Swagger, atidaryk programos vietinį `/swagger` adresą.\

Backend komandas vykdyk `EnergyRate/` kataloge, kuriame yra `EnergyRate.csproj`. Lokalus API adresas: `https://localhost:7154/api`. Jei reikia, patvirtink vietinį HTTPS sertifikatą komanda `dotnet dev-certs https --trust`.

### 7.3. Frontend paleidimas

Reikalinga su Vite suderinama Node.js versija ir npm. Atskirame terminale, pagrindiniame repozitorijos kataloge, vykdyk:

```bash
cd frontend
npm install
```

Kataloge `frontend/` sukurk arba atnaujink `.env` failą:

```env
VITE_API_URL=https://localhost:7154/api
```

Paleisk frontend:

```bash
npm run dev
```

Naršyklėje atidaryk `http://localhost:5173`. Backend ir PostgreSQL turi būti paleisti. Backend CORS konfigūracijoje turi būti leidžiamas frontend adresas.

Frontend kodo patikrinimas ir produkcijos versijos kompiliavimas:

```bash
npm run lint
npm run build
npm run preview
```

Produkcijos versijoje API adresas nustatomas per `.env.production` arba Vercel aplinkos kintamąjį `VITE_API_URL`. `npm run preview` naudoja jau sukompiliuotą produkcijos versiją.

## 8. Naudotojo sąsaja

Frontend realizuotas anglų kalba, naudojant React komponentus ir tamsią spalvų paletę.

- Pagrindinis puslapis, registracijos ir prisijungimo formos.
- Gamintojų katalogas, konkretaus gamintojo gėrimų sąrašas, gėrimo ir atsiliepimo informacijos puslapiai.
- Pagal naudotojo rolę rodomi kūrimo, redagavimo ir šalinimo veiksmai modaliniuose languose.
- Sąrašų filtravimas ir puslapiavimas, interaktyvus įvertinimas žvaigždutėmis.
- Nuotraukų redaktorius, leidžiantis keisti mastelį, poziciją ir fono spalvą.
- Įvesties validacija, klaidų ir sėkmės pranešimai, užkrovimo indikatoriai bei animacijos.
- Adaptyvus kortelių išdėstymas, mobilioji navigacija ir prie ekrano dydžio prisitaikančios nuotraukos. Pagrindinis adaptyvaus dizaino lūžio taškas – 768 px.

Frontend saugo sesijos duomenis `sessionStorage` saugykloje, automatiškai prideda Access Token prie apsaugotų užklausų ir prireikus atnaujina žetonus. Prieigos teisės galutinai tikrinamos backend dalyje.

## 9. Sistemos publikavimas

| Komponentas | Talpinimo paslauga |
|---|---|
| Frontend | Vercel (Hobby) |
| Backend | Azure App Service (F1) |
| Duomenų bazė | Azure Database for PostgreSQL Flexible Server (B1ms) |
| Programinis kodas | GitHub |

- Frontend: https://energyrate.vercel.app/
- REST API bazinis adresas: https://energyrate-api-d0ejfwdrfuawbdfw.denmarkeast-01.azurewebsites.net/api

Frontend publikuojamas iš GitHub repozitorijos `frontend/` katalogo. `vercel.json` konfigūracija užtikrina React Router maršrutų veikimą perkraunant puslapį. Backend publikuojamas į Azure App Service naudojant .NET produkcijos versiją. Duomenų bazės prisijungimo eilutė ir JWT slaptasis raktas nustatomi Azure aplinkos kintamuosiuose, o CORS politika leidžia užklausas iš Vercel domeno.

Publikuota sistema veikia nepriklausomai nuo kūrėjo kompiuterio, kol aktyvios talpinimo paslaugos ir neviršyti jų limitai.
