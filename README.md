<!-- project-profile-20261227 -->
<div align="center">
  <h1>Social Media Dashboard</h1>
  <p><strong>An Express/MongoDB exercise for accounts and a simple post dashboard.</strong></p>
  <p dir="rtl">تمرين ويب لتسجيل الحسابات وإدارة المنشورات.</p>
  <p><a href="#project-at-a-glance">Project at a glance</a></p>
</div>

## Project at a glance

- Browser registration and login pages.
- Post listing, creation, modification and deletion routes.
- Local MongoDB and Docker Compose setup.

| | |
| --- | --- |
| **Stack** | Node.js · Express · MongoDB/Mongoose · HTML/CSS · Docker |
| **Visual identity** | Light gray `#F5F5F5`, blue `#0077CC`, white `#FFFFFF`, charcoal `#333`. |
| **Project status** | Coursework, separate from the Social Intelligence product. No live homepage configured. |

---

## Original project documentation

# Social Media Dashboard — coursework

An Express and MongoDB learning project with a browser-based registration, login and post dashboard. This is separate from the Social Intelligence product.

## Run locally

Install Node.js and npm and start a local MongoDB instance. Set your own `MONGO_URI` and `SECRET_KEY` in the runtime environment; never commit secrets.

```bash
npm install
node app.js
```

Open the URL printed by the server. Browser pages live in `public/`; `app.js` contains the routes and database logic. Docker Compose configuration is also included.

## API overview

| Method | Route | Purpose |
| --- | --- | --- |
| POST | /register | Register |
| POST | /login | Sign in |
| GET | /posts | List posts |
| POST | /post | Add post |
| PUT / DELETE | /posts/:postId | Modify or remove a post |

## Verification and scope

Use disposable local accounts and sample posts. Check registration, login, creation, editing and deletion, then try the same endpoints without signing in. Run `npm test` to exercise the actual HTTP server's public pages, unauthenticated route protection and rejection of malformed registration/login payloads. This test uses a random local loopback port and no real database or credentials. It does **not** exercise authenticated MongoDB CRUD; use a disposable local MongoDB instance for those manual checks. This educational authentication implementation is not production-hardened; do not use real credentials or expose it to the internet without a security review.

Apache-2.0; see [LICENSE](LICENSE).
