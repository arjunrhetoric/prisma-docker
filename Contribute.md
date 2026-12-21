## Manual Installation
    - Install nodejs locally 
    - clone the repo
    - install the dependencies (npm i)
    - start the db locally 
        - docker run -e POSTGRES_PASSWORD=your_password -d -p 5432:5432 postgres
        - Go to neon.tech and get yourself a new db and its corresponding credentials
    - Change the .env file and update with your actual db credentials
    - npx prisma migrate
    - npx prisma generate
    - npm run build
    - npm run start


## Docker Installation
    - 


## Docker Compose installation steps

