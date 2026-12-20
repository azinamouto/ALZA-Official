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

The contact page posts inquiries to [FormSubmit](https://formsubmit.co/documentation) using the address in `COMPANY_INFO.primaryEmail`. “Inquiry submitted” means FormSubmit accepted the request. Only a mailbox check can confirm delivery. An unconfirmed submission keeps the draft available to copy or send through an email app.

To verify delivery after setup or a change of recipient, submit a clearly labeled inquiry from the deployed site's `#contact` page. In contactalza.net@gmail.com, search for `in:anywhere formsubmit` to include Spam. If FormSubmit requests activation, verify that the email names the expected site and click **Activate Form**. Then submit a fresh test and check for the subject `Inquiry — General inquiry` if you chose that category. See [FormSubmit's troubleshooting guide](https://formsubmit.co/help).
