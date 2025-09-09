# Node.js TypeScript Express App

A simple Express application built with TypeScript, demonstrating user authentication and CRUD operations.

Steps to create a TS Express App as a starter.

- `npm init -y`
- `npm i -D typescript`
- `npm i -D ts-node`

Make sure nodemon is installed if not this is the command `npm i -D nodemon`

Now we need to configure typescript in the application.

Create a `tsconfig.json` file in the root directory with the following content:

```json
{
  "compilerOptions": {
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "baseUrl": "src",
    "outDir": "dist",
    "sourceMap": true,
    "noImplicitAny": true
  },
  "include": ["src/**/*"]
}
```

Now we need to configure nodemon

Create a `nodemon.json` file in the root directory with the following content:

```json
{
  "watch": ["src"],
  "ext": ".ts,.js",
  "exec": "ts-node ./src/index.ts"
}
```

Now create a `src` directory with an `index.ts` file inside it. (If you need to change it make sure you change it in the `nodemon.json` as well)

Lastly, add the start script in the `package.json`

```json
{
  "scripts": {
    "start": "nodemon"
  }
}
```

To run the application, use the following command:

```bash
npm start
```

This will start the development server with hot reloading enabled. You can now begin building your Express application with TypeScript!
