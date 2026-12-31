# GBHS Student Hub

Baza znanja za studente iz BiH u Grazu, projekat [udruženja GBHS](https://www.gbhs.at).
Sajt je napravljen u [Docusaurusu](https://docusaurus.io/).

## Pokretanje

```
yarn          # instalacija
yarn start    # dev server, vidi i draft stranice
yarn build    # produkcijski build u build/
yarn serve    # pregled produkcijskog builda
```

## Sadržaj

- Stranice su u `docs/`, a redoslijed i meni u `sidebars.ts`. Za novu stranicu kreni od `docs/_TEMPLATE.md`.
- Stranica s `draft: true` se vidi samo u dev modu. U produkciji njena kartica na početnoj ima oznaku "Uskoro", a linkovi na nju su običan tekst.
- Kad je stranica gotova i provjerena, stavi `draft: false` i ažuriraj `last_update`.
- Pokvaren interni link ruši `yarn build`.
- Pretraga se gradi pri `yarn build` i obuhvata samo objavljene stranice. Ne radi uz `yarn start`; lokalno je isprobaj s `yarn build && yarn serve`.

## Objava

Sajt se objavljuje na https://wiki.gbhs.at preko GitHub Pages.

GitHub Actions provjerava build na svakom pull requestu i pushu u `main`.
Objava je ručna: **Actions → Site → Run workflow** na grani `main`.
Prije prve objave u **Settings → Pages** postavi **Source** na **GitHub Actions** i **Custom domain** na `wiki.gbhs.at`.
DNS za gbhs.at je u Cloudflareu: `CNAME wiki → mirzacamic.github.io`, DNS only.

## Licenca

Vidi [docs/license.md](docs/license.md).
