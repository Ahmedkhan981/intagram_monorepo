
import express, { type Application } from 'express';
import compression from 'compression';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import session from 'express-session';

import homeRoutes from './routes/homepage.routes';
import { envConfig } from "@/lib/Env";
import { errorMiddleware, authMiddleware, loggerMiddleware, notFoundMiddleware } from './middleware';

const app: Application = express();
;

// Env config
envConfig();

// Middleware setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
    session({
      secret: 'your-secret-key',
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'none', // if using frontend on another domain
        maxAge: 1000 * 60 * 60,
      },
    }),
  );

app.use(cookieParser());
app.use(express.static('public'));

app.use(compression({
  level: 6,
  threshold: 1024,
}));





// Third-party middleware
app.use(cors());
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"], 
      styleSrc: ["'self'", "'unsafe-inline'"],
    }
  }
}));

// Rate limiter
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: "Too many requests, please try again later.",
  })
);

app.use(morgan('dev'));

// Custom middleware
app.use(loggerMiddleware);
app.use(authMiddleware);

// Routes
app.use('/', homeRoutes);

// Error handling
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;

