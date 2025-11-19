# Material Design Navigation App

Yksinkertainen React Native TypeScript -sovellus Material Design -navigaatiolla.

## 📁 Projektirakenne

```
├── src/
│   ├── App.tsx                    # Pääsovellus
│   ├── components/
│   │   └── CustomAppBar.tsx       # Material AppBar
│   └── screens/
│       ├── HomeScreen.tsx         # Aloitusnäyttö  
│       └── SecondScreen.tsx       # Toinen näyttö
├── index.js                       # Entry point
├── package.json                   # Riippuvuudet
└── tsconfig.json                  # TypeScript config

```

## ✅ Ominaisuudet

- **Material Design** (React Native Paper)
- **Stack Navigation** (React Navigation)
- **Custom AppBar** ehdollisilla ikoneilla
- **TypeScript** kaikki komponentit
- **Yksinkertainen rakenne** - ei turhia tiedostoja

## 🎯 Navigation

- **Home Screen**: Arrow-right ikoni → Second Screen
- **Second Screen**: Back-painike → Home Screen

## 🚀 Käyttöönotto

1. **Asenna riippuvuudet**: `npm install`
2. **Käynnistä Metro**: `npm start`
3. **Android**: `npm run android`
4. **iOS**: `npm run ios`

## 📱 Sovelluksen toiminta

- **Home Screen**: Klikkaa `→` -ikonia tai painiketta → siirtyy Second-näytölle
- **Second Screen**: Klikkaa `←` -ikonia tai painiketta → palaa Home-näytölle
- **AppBar**: Näyttää automaattisesti oikean ikonin riippuen nykyisestä näytöstä
