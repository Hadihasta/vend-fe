Vend Machine Apps
=================================

Run On local : 
Go to root file

change ENV_EXAMPLE to .env and config to your db string DATABASE_URL="mysql://username:password@localhost:3306/mydb"
npm i (install all package on package json)
npx prisma migrate dev (migrate)
npx prisma generate (migrate)
npx prisma db seed (seed db)

