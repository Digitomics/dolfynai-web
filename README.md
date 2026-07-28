# DolfynAI — Website (Firebase Hosting on GCP)

Static HTML/CSS/JS site. No build step. Deployed on **Firebase Hosting** (Google Cloud).

## Pages
index.html (Home) · how-it-works · the-work · roles · colleges · outcomes ·
apply · mentors · partners · about · faq · contact

`firebase.json` — hosting config (clean URLs, caching, security headers).
`.firebaserc`   — points the CLI at your Firebase project.

---

## Deploy: step by step

### One-time setup

1. **Create a Firebase project** at https://console.firebase.google.com
   (this is also a Google Cloud project — same thing). Note the **Project ID**.

2. **Edit `.firebaserc`** — replace `dolfynai` with your real Project ID.

3. **Install the CLI** (needs Node.js):
   ```bash
   npm install -g firebase-tools
   firebase login
   ```

4. **Create the Hosting site** (the name becomes <name>.web.app):
   ```bash
   firebase hosting:sites:create dolfynai-site
   ```
   Make sure this matches `"site"` in `firebase.json`. If you skip this,
   Firebase uses the default site named after your project.

### Deploy (every time)

From inside this folder:

```bash
firebase deploy --only hosting
```

That's it. You get a live HTTPS URL at `https://dolfynai-site.web.app`
(and `…firebaseapp.com`). Clean URLs work automatically — `/roles` serves `roles.html`.

### Custom domain

Firebase Console → Hosting → Add custom domain → enter `dolfyn.ai` →
follow the DNS records it gives you. HTTPS cert is provisioned automatically.

---

## Growing into the full platform (LMS / mentors / students) — later

Keep **everything in this one Firebase project**. Don't make separate apps.

- **Marketing site** (this) → Firebase Hosting, site `dolfynai-site` → `dolfyn.ai`
- **The platform** (LMS, mentor mgmt, student mgmt) → a *second* Hosting site
  in the same project, e.g. `dolfynai-app` → `app.dolfyn.ai`, sharing one backend.

When you build the platform, add these (all in the same project):

| Need | Firebase / GCP service |
|------|------------------------|
| Logins (students, mentors, admins) | **Firebase Authentication** (no passwords stored by you) |
| Store mentor / student / cohort data | **Cloud Firestore** (NoSQL) — create in `asia-south1` (Mumbai) for India users |
| Role-gating & data privacy | **Firestore Security Rules** (e.g. students read only their own record) |
| Form handling, emails, server logic | **Cloud Functions** (+ a mail provider) |
| File uploads (project artifacts, avatars) | **Cloud Storage for Firebase** |

### Suggested Firestore data model (for when you build it)
```
users/{uid}        { name, email, role: student|mentor|admin, createdAt }
mentors/{uid}      { company, title, expertise[], availability, bio }
students/{uid}     { cohortId, college, progress, links }
cohorts/{id}       { name, projectId, memberUids[], startDate }
projects/{id}      { brief, milestones[], status }
reviews/{id}       { projectId, mentorUid, notes, score, createdAt }
```
Add a second Hosting site when ready:
```bash
firebase hosting:sites:create dolfynai-app
# then add a second target in firebase.json and deploy with --only hosting:app
```

---

## Notes
- **Cost**: free tier covers a marketing site comfortably; Firestore/Auth also have
  generous free tiers for early cohorts.
- **Forms**: Apply/Contact forms are front-end only today. Wire them to a
  **Cloud Function** (→ email via a provider, or → Firestore) when you add the backend.
- Replace the `hello@dolfyn.ai` placeholder email and add real mentor logos before launch.
- **Data residency**: with users in India, create Firestore in `asia-south1` and keep
  stored PII minimal and access-controlled (relevant to India's DPDP Act).
