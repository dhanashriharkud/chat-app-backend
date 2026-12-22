# Live Chat — Backend

Node.js and Express backend for real-time messaging using Socket.IO and MongoDB.

## Technology stack
Express, Socket.IO, Mongoose, JWT, bcryptjs, dotenv.

## API overview
- `/api/auth` — authentication routes
- `/api/users` — user routes
- `/api/chats` — chat routes
- `GET /api/health` — health check

## Local setup
Install Node.js and configure a development MongoDB connection. Review `utils/db.js` and authentication configuration before running.

```bash
npm install
npm start
```

The default port is 5000. Set `PORT` to override it and `CLIENT_URL` to allow a different frontend origin. Check http://localhost:5000/api/health.

## Security
The current MongoDB connection is hardcoded. Move it to an environment variable and rotate any exposed credentials before deployment. Keep authentication secrets outside source control and review access controls.

## Related repository
[Live Chat Frontend](https://github.com/dhanashriharkud/chat-app-frontend)
