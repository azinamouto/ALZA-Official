# ALZA.Net IT Solutions

Company website for ALZA.Net IT Solutions in Bohol, Philippines. Built with React, TypeScript, Vite, Tailwind CSS and Framer Motion.

## Development

```sh
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

The development server defaults to port 3000. The build writes a static site to `dist/`.

## Site structure

- `src/App.tsx` handles page transitions, hash history and service, project and privacy dialogs.
- `src/types/index.ts` defines the shared navigation labels and routes. The homepage is at the site root. Other pages use `#services`, `#work`, `#achievements`, `#approach`, `#about` and `#contact`.
- `src/data/companyData.ts` holds the service scopes, project records and launch status, DICT showcase names, delivery stages, team and contact address.
- `src/components/home/` contains the hero, project carousel, service directory, interactive delivery stages, team and contact call to action.
- `src/index.css` defines the light and dark themes and shared editorial styles. Motion primitives are in `src/components/common/`.
- `index.html` contains search metadata, structured data and font links. Keep the founder names and email in sync with the company records.

## Project imagery

Vite imports the original files from `assets/`. Keep the filename capitalization intact for case-sensitive deployments.

- `ALZA-logo.png` contains both the mark and the lettering. The Brand component frames the artwork in the header and footer.
- `DICT.jpg` is the group photo for the showcase featuring Bohol Terminal Express, Pagalantawon and SUGO App.
- `intraOffice01.png` shows the One Talibon Intraoffice Portal homepage. `IntraOffice02.jpg` documents the launch.
- `GAD-SDD.png` shows the TAGAD transparency portal preview. `TALGOV.png` shows the TalGov municipal website preview. Both projects are listed as upcoming.

## Inquiries

The site prepares the inquiry locally for review. Visitors can open a prefilled email to contactalza.net@gmail.com or copy the text into a mail service. Sending and delivery are handled by the visitor’s email provider. There is no form submission server or delivery confirmation.
