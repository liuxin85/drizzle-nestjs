npm i drizzle-orm pg
npm i -D drizzle-kit @types/pg
nest g mo drizzle

npm i @nestjs/config

npx drizzle-kit generate
npx drizzle-kit migrate
npx drizzle-kit studio

npm i @faker-js/faker

npm run db:seed

nest g res post --no-spec