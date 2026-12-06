# Avanza – web stranica

Stranica: https://zrianc.github.io/avanza/

## Kako urediti tekstove i dodati klijente

1. Otvori **https://app.pagescms.org** i prijavi se svojim GitHub računom.
2. Odaberi repozitorij **avanza**.
3. Lijevo u izborniku odaberi što želiš urediti:
   - **⭐ Klijenti i recenzije**: novi klijent s logom, nova recenzija
   - **📸 Događaji (članci)**: novi članak o događaju sa slikama i videom
   - **🧩 Usluge**: dodavanje, brisanje i preimenovanje usluga
   - **🏠 Početna**, **👋 O nama**, **✉️ Kontakt**: tekstovi na stranicama
   - **⚙️ Kontakt podaci, mreže i statistike**: email, telefon, linkovi, brojke
4. Promijeni što trebaš i klikni **Save**.
5. Promjene se na stranici vide za 1–2 minute.

### Novi klijent s logom
U **⭐ Klijenti i recenzije** u dijelu *Klijenti (logotipovi)* klikni **Add**, upiši naziv i uploadaj logo
(najbolje PNG ili SVG s prozirnom pozadinom). Ako logo nije dodan, prikazuje se ime klijenta.

### Nova usluga
U **🧩 Usluge** klikni **Add** i ispuni naziv, kratki opis, duži opis i stavke.
Za brisanje usluge koristi ikonu kante. Nova usluga se sama pojavi na početnoj, u footeru i u kontakt formi.

### Novi članak o događaju
U **📸 Događaji (članci)** u dijelu *Članci o događajima* klikni **Add** i ispuni:
naslov, datum, kratki opis, naslovnu sliku i tekst. Po želji dodaj i galeriju slika i video.
Za video zalijepi YouTube ili Vimeo link, ili uploadaj kratki MP4 (do ~20 MB).
Ako članak još nije spreman, uključi **Sakrij članak**.
Najnoviji članci se sami pojavljuju na stranici Događaji i na početnoj.

---

Tehnički: sadržaj je u mapi `content/` (JSON), logotipovi u `images/`, a polja editora su definirana u `.pages.yml`.
