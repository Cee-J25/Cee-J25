# Personal Introduction Website

A responsive, editable personal profile site made with plain HTML, CSS and JavaScript. No paid hosting or build tools are required.

## 1. Edit your details

Open the folder in Visual Studio Code.

### `index.html`
Use Ctrl+F to find and replace:
- `Your Name` — your display name and page title.
- `YOUR_USERNAME` — Instagram, LinkedIn and GitHub usernames/URLs.
- `YN` — the two-letter initials shown in the profile circle.
- The hero role and introduction paragraph.
- The two paragraphs under “A little about me”.
- The interest card headings and descriptions.
- `Based in South Africa` and `EST. 20XX`.

For social links, replace the full `href` URL. Example:
`https://www.instagram.com/myusername/`

### `script.js`
At the top, edit the `CONTACT` values:
- `phone`: include `+` and country code, with no spaces. Example `+27821234567`.
- `whatsapp`: country code and number only, digits only. Example `27821234567`.
- `email`: your email address.

The Call, WhatsApp, Email and Copy Email buttons use these values automatically.

### `styles.css`
Change the visual design:
- `--bg`: page background.
- `--text`: main text.
- `--muted`: secondary text.
- `--accent`: highlight colour.
- `--panel`: card background.
The `@media` sections near the bottom control tablet and phone layouts. Keep them in place to preserve responsiveness.

## 2. Save the files on your computer
1. Download and extract `personal-introduction-site.zip`.
2. Move the extracted `personal_site` folder somewhere easy to find, such as Documents or Desktop.
3. Open VS Code → File → Open Folder → choose `personal_site`.
4. Edit the files and press Ctrl+S to save.
5. Preview it: open `index.html` in a browser, or use VS Code's Live Server extension if installed.

## 3. Publish for free with GitHub Pages
1. Sign in or create a free account at https://github.com/.
2. Click **New repository**.
3. Name it `yourusername.github.io` (replace `yourusername` with your GitHub username).
4. Choose **Public**, then create the repository.
5. In the new repository, choose **Add file → Upload files**.
6. Open your local `personal_site` folder and upload the three files — `index.html`, `styles.css`, and `script.js` — directly into the repository's top level. Do not upload a nested folder containing them.
7. Commit the upload to the `main` branch.
8. Open repository **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select branch `main` and folder `/ (root)`, then Save.
9. Wait a few minutes. Your site should be available at `https://yourusername.github.io/`.

If you use a repository with a different name, the address is usually `https://yourusername.github.io/repository-name/`.

## 4. Updating the live site later
1. Edit and save the files on your computer.
2. Open the same GitHub repository.
3. Upload the changed files again (or open a file on GitHub and use the pencil icon to edit).
4. Commit the changes. GitHub Pages republishes the site automatically, usually within a few minutes.

## Important privacy and safety notes
- Everything in a public GitHub Pages site can be viewed by anyone. Only publish contact details and social links you are comfortable sharing.
- Do not put passwords, ID numbers, private documents, API keys, or confidential information in these files.
- The site is static: it does not store messages or provide a private contact form. The buttons open the visitor's phone, WhatsApp or email app.
- Test the phone and WhatsApp links on a mobile device. A desktop computer may not have a calling app configured.
