1. Server build with Express JS

- npm init -y
- npm i express cors dotenv pg typescript
- npx tsc --init
- npm i --save-dev @types/express
- npm i --save-dev tsx
- npm i --save-dev @types/cors
- npm i --save-dev @types/pg

2. Setup Basic Server

### in ts-config

- uncomment fileLayout in tsconfig
- enable nodeJS (lib, types) and install node types
- replace "module" value with "esnext"
- add "moduleResolution": "bundler",
- comment out "verbatimModuleSyntax": true,
- add these after the 2nd last bracket -
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]

### in package json

- change "type" value with module
- add these in script
        "dev": "tsx watch src/server.ts",
        "start": "tsx dist/app.js",
- replace main value with "src/server.ts"

# Library Management

- book
  -- id, titel, author, isbn, total_copies, available_copies
- auth
  -- id, name, email, password, role
- borrow

3.