import "express-session";

declare module "express-session" {
  interface SessionData {
    initialized?: boolean;
  }
}

declare global {
  namespace Express {
    interface Request {
      sessionID: string;
    }
  }
}

export {};
