# Express API with Prisma, Zod, ESLint, and Yarn

A Node.js REST API project built with Express, Prisma ORM, Zod validation, and ESLint for code linting. Uses Yarn as the package manager.

## 📦 Tech Stack

- **Express** – Web framework
- **Prisma** – ORM for PostgreSQL, MySQL, SQLite, etc.
- **Zod** – Schema validation
- **ESLint** – Linter
- **Yarn** – Dependency manager

## 🚀 Getting Started

### 1. Install dependencies
```bash
yarn install
```

### 2. Set up environment
Create an `.env` file:
```
NODE_ENV=local
PORT=3000
DATABASE_URL="postgresql://user:pass@host:port/dbname?schema=schemaname"
```

### 3. Prisma setup
```bash
# Generate Prisma client
npx prisma generate

# Apply schema to DB
npx prisma migrate dev --name init
```

### 4. Run the app
```bash
# Development
yarn dev

# Production
yarn start
```

## ✅ Linting

Run ESLint:
```bash
yarn lint
```

## 🧪 Validation (Zod)

Example schema file:
```javascript
const { z } = require('zod');

const UserSchema = z.object({
    username: z.string().min(3),
    email: z.string().email(),
});

export { UserSchema };
```

## 🛠 Custom Error Handling

In each controller use:
```javascript
try {
    // logic
} catch (err) {
    next(err); // Handled by error handler middleware
}
```

Custom error handler is located at:
`middlewares/error.middleware.js`

## 📜 Scripts

```json
"scripts": {
    "dev": "nodemon server.js",
    "start": "node server.js",
    "lint": "eslint ."
}
```

## ⚙️ ESLint Rules

- 4-space indentation
- Single quotes
- Trailing comma (multiline)
- No spacing in array brackets
- Space inside object brackets
- Allow console.log

## 📌 Notes

- MUST use Yarn (`yarn install`), this project rejects `npm install`.
- Use `NODE_ENV=development` during development.

Happy coding! 🤘