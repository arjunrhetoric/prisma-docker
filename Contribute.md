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
    - Install docker
    - Start postgres 
        - docker run -e POSTGRES_PASSWORD=your_password -d -p 5432:5432 postgres
    - Build the image 
        - `docker build -t prisma-docker-image`
    - Start the image 
        - `docker run -p 3000:3000 prisma-docker-image`
     


## Docker Compose installation steps

    - Install docker, docker-compose
    - Run `docker-compose up`



