# Vibras Resources Limited — Website

The complete static agricultural commodity export website, including the latest
company profile, vision and mission, leadership biographies, commodity catalogue,
contact details, enquiry form and subtle animations.

## Preview
Extract this ZIP and open `dist/index.html` in a web browser. The compiled website
includes its fonts, icons and images locally. No server, database or API keys are required.

## Edit and build
- `dist/index.html`: page structure and content
- `dist/app.js`: product catalogue, filters, profile dialogs, enquiry and animation logic
- `input.css`: Tailwind CSS source and custom styling
- `dist/assets/`: images, fonts and icons
- `dist/styles.css`: generated CSS

To regenerate the CSS, install Node.js/npm and run:
```
npm ci
npm run build
```

## Deploy
For any static web hosting provider, upload the contents of `dist/` to the website
document root. To deploy from a Git repository using Vercel, use the build command
`npm run build` with output directory `dist` (or simply upload the compiled static files
to a compatible static hosting service).

## Enquiries
The enquiry form prepares an email to the company address using the visitor's email
application (or copies the enquiry to the clipboard). It does not directly send email
from a server and does not store visitor details.

Contact: Vibrasresourcesltd@gmail.com | +234 802 228 2829
Address: 10, Olabode George Street, Victoria Island, Lagos, Nigeria.

The source archive excludes development dependencies, Git metadata, credentials,
and platform-specific site identity.

### Vercel project

Import the GitHub repository in Vercel as a new project. The included `vercel.json`
already defines the static framework, install command (`npm ci`), build command
(`npm run build`), and output directory (`dist`). No environment variables are required.
