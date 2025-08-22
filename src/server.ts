import express from 'express';

const createServer = () => {
    const app = express();
    const port = process.env.APP_PORT;

    app.listen(port, () => {
        console.log("process.env: ", process?.env as any);
        console.log("Appliction runninng successfully on port: " + port)
    })

    return app;
}

export default createServer;