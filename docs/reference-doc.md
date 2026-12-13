Backend:
    NodeJS Runtime, Express Framework
    (npm install express)
    (npm install dotenv)

Commands to start server:
    npm run dev


Unit Tests:
    npm test
    Or
    npm run test

The commands are specified in the package.json file under scripts and
"type": "module" specifies we are using ES Modules


Health Check – GET /health
    A lightweight endpoint used by production infrastructure to verify that the backend process is alive and responding.
    Can be used by monitoring systems and load balancers.
    Future use: Can be configured with Nginx for backend health monitoring.