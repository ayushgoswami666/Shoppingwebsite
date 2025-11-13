<!-- shuru main hamne vite project ko react aur javascript use karke  intialize kiya
       fir hamne tailwind ko install kiya aur usse plugin kiya vitecondfig main
      sab se phele hamne apni ui ko teen part main divide kiya 
      1. header
       features add kare hai left side icon of the shopping cart and the name of web site
       web 3 Shopping website tailwind use karte hue
       right side hame add karna hai search bar 
       2. body hame sare jo product hai api se se fetch karake usko ham
        sabse phele ham ne is main component folder main ek  Productcard nam ki file bani
        usmain hamne card ka pura structture likha taki hame bar bar na likhna pade
        phir hamne body file main fetch use karrke api de data mangaya
        use state se hamne product aur loading state ka state bani taki ham api se ane wale data ko store kar sake
        fir useefect jo ki component ke load hote hi chalta hai or api se data fetcch karke deta hai
        fir .json se uska data json form main store karaya
        fir search bar user jis name se type karta hai usko searchQuery pro ke through yaha recive kara hai
        fir filtered array main sare filterd product ko add kiya aur productCard  ke through ui par usko dika diya-->

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
