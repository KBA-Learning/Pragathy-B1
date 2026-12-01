# Express.js – Backend Development Basics

## 1. Prerequisites

Install the following:

- Node.js
- npm (Node Package Manager)
- Visual Studio Code
- Postman (for API testing)

## 2. Initialize the Node.js project:

```bash
npm init -y
```

This creates the `package.json` file.

## 3. Configure ES Modules

Open `package.json` and add the following property:

```json
"type": "module"
```

This enables ES6 module syntax (`import` and `export`).

## 4. Install Required Packages

Install Express:

```bash
npm install express
```

Install dotenv for environment variable management:

```bash
npm install dotenv
```

## 5. Running the Express Server

After writing the server code, execute:

```bash
node server.js
```

To automatically restart the server whenever code changes, install nodemon:

```bash
npm install --save-dev nodemon
```

Add the following scripts inside `package.json`:

```json
"scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
}
```

Run the development server:

```bash
npm run dev
```

## 6. Working with Environment Variables

Create a `.env` file and define the port number.

Example:

```env
PORT=8000
```

Use dotenv to load the environment variables into your application.

Add `.env` and `node_modules` to `.gitignore`:

```text
node_modules/
.env
```
