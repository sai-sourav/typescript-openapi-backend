export const env = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || "development",
  API_BASE_URL: process.env.API_BASE_URL || "https://api.example.com",
  DATABASE_URL: process.env.DATABASE_URL || "postgres://user:password@localhost:5432/mydb",
  JWT_SECRET: process.env.JWT_SECRET || "your_jwt_secret",
  LOG_LEVEL: process.env.LOG_LEVEL || "info",
};
