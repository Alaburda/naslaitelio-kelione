# Našlaitėlio kelionė į Jeruzalę

Interaktyvus puslapis apie Mikalojaus Kristupo Radvilos Našlaitėlio piligriminę kelionę (1582–1584): žemėlapis, 30 stočių, bendrakeleiviai, to meto vaizdai ir dienoraščio citatos.

**Puslapis:** https://alaburda.github.io/naslaitelio-kelione/

## Kaip paleisti

Statinis puslapis be priklausomybių ir be kūrimo žingsnio:

```
python -m http.server 8000
```

## Sandara

| Failas | Turinys |
| --- | --- |
| `data/stotys.js` | stotys: datos, koordinatės, tekstai, citatos su originalu ir puslapiu |
| `data/kita.js` | bendrakeleiviai ir dienų paskirstymas |
| `data/vaizdai.js` | vaizdų aprašai, nuorodos ir licencijos |
| `data/geo.js` | supaprastinti krantai, ežerai ir upės |
| `js/zemelapis.js` | žemėlapis drobėje |
| `js/puslapis.js` | slinktis, laiko juosta, diagramos |

## Šaltiniai

- Dienoraštis: *Mikołaja Krzysztofa Radziwiłła peregrynacja do Ziemi Świętej (1582–1584)*, parengė J. Czubek, Kraków, 1925 ([PDF](https://bc.radom.pl/Content/44300/18-474.pdf)).
- Citatas iš lenkų kalbos išvertė dirbtinis intelektas (Claude). Vertimas neoficialus; radus klaidą, prašom pranešti.
- Pravardės legenda ir leidimų skaičius: A. Vasiliauskas, [„Bastūnas Radvila“](https://www.ldkistorija.lt/bastunas-radvila-mikalojaus-kristupo-radvilos-naslaitelio-kelione-i-jeruzale/), Orbis Lituaniae.
- Vaizdai: Wikimedia Commons. Dauguma – viešoji nuosavybė; Vikipedijos naudotojo Pofka nuotraukos – CC BY 4.0 ir CC BY-SA 4.0; Wellcome kolekcijos raižinys – CC BY 4.0. Vaizdai apkarpyti ir sumažinti. Visas sąrašas – `data/vaizdai.js` ir puslapio apačioje.
- Žemėlapio duomenys: [Natural Earth](https://www.naturalearthdata.com/) (viešoji nuosavybė).
- Šriftai: Grenze Gotisch, Alegreya, Alegreya Sans (SIL Open Font License 1.1).
