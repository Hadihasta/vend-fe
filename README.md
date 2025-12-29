Vend Machine Apps
=================================

Run On local : 
Go to root file

change ENV_EXAMPLE to .env and config to your db string DATABASE_URL="mysql://username:password@localhost:3306/mydb"
change NEXT_PUBLIC_BASE_URL= http://localhost:3000/api/v1 (default url port)
npm i (install all package on package json)
npx prisma migrate dev (migrate)
npx prisma generate (migrate)
npx prisma db seed (seed db)
npx prisma studio (check database)

npm run dev (run apps)

![apps looks](image.png)