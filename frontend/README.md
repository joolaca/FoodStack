# FoodStack Frontend Starter

## Mi publikus?
- /login
- /register

## Mi protected?
- /restaurants
- /orders
- minden más route alapból protected

## Hogyan működik most a védelem?
- login után az access tokent elmentjük localStorage-be és cookie-ba
- a Next.js middleware a cookie alapján dönti el, hogy be vagy-e jelentkezve
- ha nincs token, a protected oldalak /login-ra dobnak vissza
- ha van token, a /login és /register oldalakról /restaurants-ra irányít át

## Fontos
Ez most tanuló/prototípus megoldás. Később jobb lesz httpOnly cookie-s authra átállni.
