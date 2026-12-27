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

Use disposable local accounts and sample posts. Check registration, login, creation, editing and deletion, then try the same endpoints without signing in. The existing `npm test` script is a placeholder (not a passing suite). This educational authentication implementation is not production-hardened; do not use real credentials or expose it to the internet without a security review.

Apache-2.0; see [LICENSE](LICENSE).
