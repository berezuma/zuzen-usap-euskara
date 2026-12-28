# USaP Euskara eta Literatura II — 20 entrenamendu-eredu

Ereduek EHUren 2027ko azterketarako gida, eredua eta irizpideak jarraitzen dituzte (2026ko urria); ariketa-motak 2025 eta 2026ko azterketetatik hartuta daude. Lau egitura-mota daude, eta txandaka erabiltzen dira:

| Mota | Oinarria | 1.1 Ulermena | 2.1 A aukera (A.3.1, A.3.2, A.3.5) | 2.1 B aukera (A.3.3, A.3.4, A.3.6) |
|---|---|---|---|---|
| **X** | 2026 ohikoa | 4 galdera ireki (1 p) + laburpena (1 p) | akatsak zuzendu · sinonimoak · berridazketak (zure hitzekin) | aditza moldatu · definizioak · berridazketak (elementua emanda) |
| **Y** | 2026 ez-ohikoa | 4 galdera ireki (1,5 p) + gaia (0,5 p) | definizioak · berridazketak (zure hitzekin) · sinonimoak | eratorpena · aditza moldatu · berridazketak (elementua emanda) |
| **Z** | 2025 ohikoa | gaia (0,5 p) + laburpena (1,5 p) | berridazketak (elementua emanda) · sinonimoak · eratorpena | definizioak · aditza moldatu · berridazketak (zure hitzekin) |
| **W** | 2025 ez-ohikoa | 5 test-galdera (1 p) + laburpena (1 p) | berridazketak (elementua emanda) · aditzak · definizioak | sinonimoak · eratorpena · berridazketak (zure hitzekin) |

**Ideien eskema** (1.1): txantiloian `**A.2.3 Eskema:**` duten ereduek (03, 08, 11, 16, 19) eskema dute: Z motakoek gaia (0,5 p) + eskema (1,5 p); W motakoek eskema (1 p) + laburpena (1 p).

2.1eko ariketa bakoitzak 0,5 puntu balio ditu, EHUren 2027ko ereduan bezala. Fitxategi guztiek galderak, gaia eta laburpena dituzte; aplikazioak goiko taulakoak bakarrik erakusten ditu (`COMBOS`, `app/grading.js`). Fitxategietako A.1 eta A.2 ataletako puntuak ez dira erabiltzen.

## Ereduak

| # | Gaia | Mota | B.1 generoa | B.2 testua (ez da erabiltzen) |
|---|---|---|---|---|
| 01 | Loa | X | iritzi-artikulua | poema |
| 02 | Euskara aisialdian | Y | mezu elektronikoa | aipua |
| 03 | Moda azkarra | Z | azalpen-testu zientifiko dibulgatiboa | iragarkia |
| 04 | Belaunaldiak | W | dekalogoa | atsotitza |
| 05 | Turismoa | X | iritzi-artikulua | komikia |
| 06 | Akatsak eta porrota | Y | literatur testua: narrazio laburra | mikroipuina |
| 07 | Liburutegiak | Z | gutun formala | aipua |
| 08 | Etxebizitza | W | dekalogoa | elkarrizketa |
| 09 | Bideojokoak | X | mezu elektronikoa | elkarrizketa |
| 10 | Kirol femeninoa | Y | iritzi-artikulua | poema |
| 11 | Ura eta lehorteak | Z | azalpen-testu zientifiko dibulgatiboa | poema |
| 12 | Herri txikiak | W | gutun formala | iragarki ironikoa |
| 13 | Boluntariotza | X | mezu elektronikoa | poema |
| 14 | Sukaldaritza | Y | literatur testua: narrazio laburra | komikia |
| 15 | Argazkiak eta oroimena | Z | literatur testua: narrazio laburra | poema |
| 16 | Etxeko animaliak | W | gutun formala | kartela |
| 17 | Adimen artifiziala | X | iritzi-artikulua | elkarrizketa |
| 18 | Mendia | Y | azalpen-testu zientifiko dibulgatiboa | poema |
| 19 | Zuzeneko musika | Z | gutun formala | testu laburra |
| 20 | Aspertzea | W | dekalogoa | testu laburra |

## Fitxategi bakoitzaren egitura

Azterketa (A eta B atalak) eta, `---` lerroaren ondoren, **TXANTILOIA**:

- A.1: erantzunak
- A.2: gaia eta eredu-laburpena (50-60 hitz)
- A.3: erantzunak
- B.1: generoaren derrigorrezko elementuak eta ideia posibleak (150-170 hitz, genero bakarra)
- B.2: eredu-erantzuna (≤ 50 hitz). 2027tik aurrera azterketak ez du atal hau; aplikazioak ez du erakusten

Goiburuak berdinak dira fitxategi guztietan, aplikaziorako JSON bihurtzeko moduan.

## Egile-eskubideak

Testu guztiak (irakurgaiak, poemak, komikiak, iragarkiak) originalak eta fikziozkoak dira, aipu labur hauek izan ezik: Mikel Zarateri egotzitako esaldia (02), «Zahar hitz, zuhur hitz» atsotitza (04) eta Borgesen aipuaren itzulpena (07). Ez dute egile-eskubideen arazorik.

## EHUren ereduko hiru xehetasun

- **Eratorpena:** testuko bost hitz eta atzizkiak, eta atzizki bakoitzarekin asmatutako bi adibide. Adibideak `app/atzizkiak.js` zerrendarekin egiaztatzen dira. Hitza eta atzizkia 0,06 puntu; adibide bakoitza 0,02 (banaketa gurea da).
- **Sinonimoak:** sinonimoaren ordez esanahia azal daiteke; hiru hitzetik gorako erantzunak ikasleak berak ebaluatzen ditu.
- **3.2 gaitegia:** B aukerako galderak testu bat du abiapuntu (`app/data/literatura.json`, `testuak`). Egile-eskubiderik gabeko autoreak bakarrik (Agirre, Kirikiño, Lizardi, Lauaxeta), poemak jatorrizko grafian (iturria: Armiarma); prosa, moldatuta.
