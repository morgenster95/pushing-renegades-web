# Push Renegades – web

Web sportovní PR agentury Push Renegades. Statický web (HTML/CSS/JS), bez buildu a bez npm.
Komunikace s uživatelem česky.

- **Repo:** https://github.com/morgenster95/pushing-renegades-web (veřejné)
- **Živě:** https://morgenster95.github.io/pushing-renegades-web/
- **Nasazení:** push do `main` → GitHub Actions (`.github/workflows/pages.yml`) nasadí složku `web/` na GitHub Pages.
- **Později:** vlastní doména + Firebase Hosting (zdarma), `firebase.json` s `"public": "web"`.

## Struktura

| Soubor | Obsah |
| --- | --- |
| `web/content.js` | **Veškerý obsah**: sportovci, texty CZ/EN, karusel. Popis polí je na začátku souboru. |
| `web/app.js` | Šablony stránek a chování (karusel, profil, menu, formulář, animace odhalení). |
| `web/effects.js` | Prach/vítr ve scéně (`initDust`), cílová páska přes nadpis (`initFinishLine`). |
| `web/style.css` | Veškerý vzhled (jeden soubor). |
| `web/assets/athletes/<slug>/` | Fotky sportovce: `cutout`, `hero`, `portrait`, `card`, `gallery-1…6` (.webp), loga partnerů v `partneri/`. |
| `web/assets/partneri/` | Loga partnerů agentury a projektů (SVG). |
| `tools/optimize-images.py` | Převod fotek do .webp (max 1800 px, průhlednost zachová). |
| `podklady-sport/` | Zdrojové prezentace a fotky sportovců – **v .gitignore, nikdy necommitovat** (osobní telefony/e-maily). |

Podstránky přes URL: `?page=athletes`, `?page=media`, `?athlete=<slug>`, `?project=<slug>` (k2, rekord, tracking), `?event=<slug>` (hang-up-2026), `&lang=en`.

## Rozhodnutí (dodržovat)

- **Vizuál:** jen směr *RAW / Break the Frame* (tmavá `#171817` + acid žlutá `#edff38`, Barlow Condensed / DM Sans / IBM Plex Mono). Ostatní koncepty, palety a přepínače byly odstraněny – nevracet.
- **Název:** Push Renegades (dříve „Pushing Renegades“ – přejmenováno 12/2026, repo a e-mailové domény zatím beze změny). „We Push Renegades“ jen občas jako claim. Je to sportovní PR agentura (s.r.o. ve vzniku).
- **Sportovci (7):** Jana Švecová, Patrik Vebr, Tomáš Štverák, Tereza Širůčková, Barbora Závodník, Jakub „House“ Váňa (youtuber HouseBox), Tomáš Petreček (výškové horolezectví, Adventure Race, hasič z Opavy). Jakub a Tomáš Petreček = tým K2 (projekt `k2`, v dotazníku „Projekt 2K2“, 2027–2029). Další přidávat až s dodanými podklady. Agostino, Procházka, Ondra nejsou potvrzení – nezveřejňovat.
- **Akce** (`events` v content.js, `?event=<slug>`): stránka akce/závodu ze stejných prvků jako projekt (scéna, čísla, příběh, karty renegádů, video pás, galerie, kontakt). Fotky v `web/assets/events/<slug>/`. První: Hang Up 2026 (Hangár Ostrava, foto Petr Chodura).
- **Adam Ondra:** s Push Renegades ho zatím nijak nepropojujeme – nepoužívat jeho fotky (na fotkách z Hangáru je na několika, ty jsou vyřazené), nezmiňovat ho v textech. Embed původního videa je v pořádku.
- **Projekty** (K2, film Rekord, Tracking s Pavlem Paloncým) mají vlastní podstránky na šabloně profilu. Nové projekty jen přidat do `projects` v content.js.
- **Partneři** jsou zvlášť pro agenturu (HP), pro každý projekt a pro každého sportovce – každý má jiná loga. Pravidla pro dodávání log jsou v README (SVG, průhledné, bez podkladu; web je zobrazuje jednobarevně bíle a dorovnává velikost podle poměru stran). Mixit, Alza, HUDY, Leki, Česká spořitelna, Shoptet jsou zatím jen záměry – nezobrazovat jejich loga bez podpisu.
- **Mockupy:** neověřené texty a loga mají `draft: true` → štítek MOCKUP (`brand.showDrafts`). Nevymýšlet fakta o skutečných lidech; mockup psát obecně.
- **Design je hotový** – nové sekce skládat z existujících prvků (scéna, karty, časová osa, žlutý blok Pro partnery), nepřestavovat.
- **Barva sportovce** (`accent` v content.js) se použije na jeho profilu a kartě: Jana `#ff4fa0`, Patrik `#ffd400`, Tomáš `#ff6a1a`, Tereza `#4fc8ff`, Barbora `#2ee6a8`, Jakub `#a98bff`, Tomáš Petreček `#ff3b47`. Karusel na hlavní stránce zůstává žlutý.
- **Kontakty:** na web nedávat osobní telefony ani e-maily sportovců/manažerů. Poptávky jdou přes formulář agentury (předvyplní jméno sportovce).
- **Profil sportovce** = scéna jako na HP (výřez postavy + velké slovo v barvě sportovce + prach), pod ní čísla (časomíra), Moje cesta (velká fotka vlevo, text vpravo), Úspěchy (karty s ikonami), Cíle, případně Mimo závody (charita), Pro partnery (zkrácená obchodní sekce), galerie 6 fotek, kontakt. Sekce bez dat se nezobrazí.
- **Postavy ve scéně nesmí přesahovat rám fotky** (uživatel výslovně nechce). `.depth-stage { overflow: hidden }`, slidy jsou ploché (`transform-style: flat`), pořadí vrstev řídí z-index. Nevracet 3D `translateZ` – na mobilu pak postava překrývala text a na desktopu se ořezávala jména.
- **Úspěchy:** neúplný poslední řádek mřížky se roztáhne (CSS na konci style.css), ikona se vybírá automaticky (`achievementIcon` v app.js: medal/summit/flag/hold/time/finish/streak/star), lze přepsat `icon:` v content.js.
- **Animace** respektují `prefers-reduced-motion` a přepínač „Pohyb“ v patičce; prach se pauzuje mimo obrazovku.

## Jak na běžné změny

- **Mřížka karet sportovců:** 4, 5 a 7 karet mají na desktopu vlastní rozložení (7 = 4 nahoře + 3 větší dole); na tabletu/mobilu se osamocená karta v posledním řádku vycentruje. Při 8+ sportovcích zkontrolovat.
- **Galerie:** 1. a 4. fotka mají vysoké políčko → tam fotky na výšku. Jen fotky na šířku → `galleryLayout: 'wide'` (3 × 2). Výřez jednotlivé fotky `pos: '50% 85%'`. Výchozí ořez všech fotek drží horní část (`object-position: 50% 28%` v style.css), aby nebyly useknuté obličeje.
- **Meta tagy / sdílení:** výchozí v `web/index.html` (OG obrázek `assets/og.jpg` 1200×630, favicon `favicon.png`, `apple-touch-icon.png`, `icon-512.png`); per stránka je přepisuje `setMeta()` v app.js (popis z taglinu, obrázek z hero pozadí, canonical, hreflang). Po přidání sportovce/projektu/akce spustit `node tools/sitemap.js`. Při přechodu na vlastní doménu změnit adresu v index.html, robots.txt a tools/sitemap.js (robots.txt platí až v kořeni domény).

- **Vyměnit fotku:** převést `python tools/optimize-images.py foto.jpg`, uložit pod stejným názvem do `web/assets/athletes/<slug>/`.
- **Výřez postavy (cutout):** z prezentací v PDF jdou vytáhnout hotové výřezy (PyMuPDF, obrázky se smask); z běžné fotky odstranit pozadí přes `rembg` (model `isnet-general-use`). Výřez useknutý v pase je OK – postava sedí na spodní hraně rámu.
- **Nový sportovec:** zkopírovat blok v `athletes` (content.js), nová složka s fotkami, přidat do `homeAthletes`, případně do `featured`.
- **Ověření vzhledu:** Claude in Chrome nebývá připojený → headless Chrome přes DevTools protokol (screenshoty desktop 1440 px a mobil 390 px). Headless vykresluje pomalu – animace (reveal, prach) na snímcích občas nejsou doběhlé, to není chyba.

## Otevřené úkoly

- Tomáš Petreček: loga partnerů (Promat, Suunto, Salomon, Petzl, LEKI, Oakley, Assos, ZP MV ČR, MSK, Opava – zatím jen názvy), statistiky sítí (dodá), práva k fotkám (AR World Championship – Guillermo Gutierrez, Speedy_px; ostatní neznámí autoři).

- Hang Up 2026: ke schválení Honzou. Datum 12. 12. 2026 potvrzeno. Ověřit výsledky 14 a 8 boulderů, práva k fotkám Petra Chodury, souhlas Tomáše se zveřejněním. Na fotkách: Tomáš Petreček = tmavé vlasy, tričko „Moves are easy“ (potvrdit); plešatý v „I hate toe hooks“ = Honza Verner. Příjmení Barbory: web má „Závodník“, zadání „Závodníková“.

- Kontaktní formulář nic neodesílá – napojit (Formspree / Web3Forms / vlastní backend).
- Ověřit práva k fotkám od fotografů závodů (RunCzech, Malopolska, tiskové zprávy).
- Doplnit odkazy na Stravu, ověřit Instagram Patrika (`patrik.vebr` – přečteno ze screenshotu v prezentaci).
- Loga partnerů sportovců (Jana má v prezentaci jen jako obrázek) a případně YouTube video Jany.
- Výřezy Tomáše (362×1012 px) a Terezy (414×1087 px, z prezentace) jsou malé – při dodání většího vyměnit.
- Tereza: Instagram 3 029 sledujících přečteno ze screenshotu v prezentaci – ověřit. Manažer Jan Verner (kontakty z prezentace na web nedávat).
- Barbora: chybí Instagram/Strava, nabídka pro partnery (`partnerOffer`) a skuteční partneři. Výřez postavy (detail do pasu, fotka „Humility“) vyroben přes rembg.
- Jakub: výřez (415×801 px, rembg z fotky na kamenném poli) je malý – vyměnit za větší. Partneři Lego a Mixit (z dotazníku) zatím nezobrazovat bez podkladů/souhlasu; chybí statistiky sítí a info o právech k fotkám. Úspěch Triglav doplněn podle fotky (bez roku).
- Favicon a OG náhled pro sdílení.
- Logo agentury (`brand.logo`), úvodní spot (`film.video` + `videoVertical`, premiéra leden 2027), teaser filmu Rekord.
- Texty od Honzy Vernera místo mockupů (mise/vize/filozofie, projekty, FAQ, tisková zpráva); prezentace K2 od Aničky.
- E-maily info@ a media@ (David Lekeš). Domény: pushingrenegades.com/.cz + varianty s pomlčkou a push… – zvolit hlavní, ostatní přesměrovat.
