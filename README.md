# Site du Dr Omaima Lahrach, Settat

Next.js 16, React 19, Tailwind 4. Hébergement prévu : Netlify (`netlify.toml`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # version de production
```

## Mise en ligne

1. Relier le dépôt à Netlify : la commande de build est déjà configurée.
2. Ajouter le nom de domaine, puis la variable `NEXT_PUBLIC_SITE_URL`
   (ex. `https://exemple.ma`). Sans elle, l'adresse principale Netlify est utilisée.
3. Relancer un déploiement.

## Modifier le contenu

Tout est dans `src/lib/data.ts` : coordonnées, horaires, créneaux, visio,
avis, actes, médecin injecteur (`injector`) et photos avant / après.

## Images

- `docteure.webp` et `instruments.webp` : publications Instagram du cabinet.
- Les autres : Unsplash (licence gratuite). Illustrations, pas des patients du cabinet.
