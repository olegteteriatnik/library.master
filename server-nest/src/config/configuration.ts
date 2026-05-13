export default () => ({
    app: {
        port: parseInt(process.env.PORT || '3001', 10),
    },
    auth: {
        secretKey: process.env.SECRET_KEY,
        username: process.env.AUTH_USERNAME,
        password: process.env.AUTH_PASSWORD,
    },
    db: {
        host: process.env.DB_HOST,
        port: parseInt(process.env.DB_PORT || '5432', 10),
        name: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
    },
});
