// Supabase Auth integration
import { createClient } from '@supabase/supabase-js';
import type { Express, RequestHandler } from "express";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";
import { storage } from "./storage";

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("SUPABASE_URL and SUPABASE_ANON_KEY must be set");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    pool: pool,
    createTableIfMissing: false,
    ttl: sessionTtl,
    tableName: "sessions",
  });

  // Generate a secure session secret
  const sessionSecret = process.env.SESSION_SECRET || process.env.SUPABASE_JWT_SECRET!;

  return session({
    secret: sessionSecret,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: sessionTtl,
    },
  });
}

export async function setupAuth(app: Express) {
  app.set("trust proxy", 1);
  app.use(getSession());

  // Auth routes
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const { email, password, firstName, lastName } = req.body;

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
          }
        }
      });

      if (error) {
        return res.status(400).json({ message: error.message });
      }

      if (data.user) {
        // Store user in our database
        await storage.upsertUser({
          id: data.user.id,
          email: data.user.email!,
          firstName: firstName,
          lastName: lastName,
          profileImageUrl: data.user.user_metadata?.avatar_url,
        });

        // Store session
        (req.session as any).userId = data.user.id;
        (req.session as any).accessToken = data.session?.access_token;
        (req.session as any).refreshToken = data.session?.refresh_token;
      }

      res.json({ user: data.user, session: data.session });
    } catch (error: any) {
      console.error("Signup error:", error);
      res.status(500).json({ message: "Failed to sign up" });
    }
  });

  app.post("/api/auth/signin", async (req, res) => {
    try {
      const { email, password } = req.body;

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return res.status(400).json({ message: error.message });
      }

      if (data.user) {
        // Update user in our database
        await storage.upsertUser({
          id: data.user.id,
          email: data.user.email!,
          firstName: data.user.user_metadata?.first_name,
          lastName: data.user.user_metadata?.last_name,
          profileImageUrl: data.user.user_metadata?.avatar_url,
        });

        // Store session
        (req.session as any).userId = data.user.id;
        (req.session as any).accessToken = data.session?.access_token;
        (req.session as any).refreshToken = data.session?.refresh_token;
      }

      res.json({ user: data.user, session: data.session });
    } catch (error: any) {
      console.error("Signin error:", error);
      res.status(500).json({ message: "Failed to sign in" });
    }
  });

  app.post("/api/auth/signout", async (req, res) => {
    try {
      const accessToken = (req.session as any).accessToken;
      
      if (accessToken) {
        await supabase.auth.signOut();
      }

      req.session.destroy((err) => {
        if (err) {
          console.error("Session destruction error:", err);
        }
        res.json({ message: "Signed out successfully" });
      });
    } catch (error: any) {
      console.error("Signout error:", error);
      res.status(500).json({ message: "Failed to sign out" });
    }
  });

  app.get("/api/auth/user", async (req, res) => {
    try {
      const userId = (req.session as any).userId;
      const accessToken = (req.session as any).accessToken;

      if (!userId || !accessToken) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      // Verify token with Supabase
      const { data: { user }, error } = await supabase.auth.getUser(accessToken);

      if (error || !user) {
        return res.status(401).json({ message: "Invalid session" });
      }

      // Get user from our database
      const dbUser = await storage.getUser(userId);
      
      res.json(dbUser);
    } catch (error: any) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });
}

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  try {
    const userId = (req.session as any).userId;
    const accessToken = (req.session as any).accessToken;

    if (!userId || !accessToken) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Verify token with Supabase
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (error || !user) {
      // Try to refresh token
      const refreshToken = (req.session as any).refreshToken;
      if (refreshToken) {
        const { data, error: refreshError } = await supabase.auth.refreshSession({
          refresh_token: refreshToken
        });

        if (refreshError || !data.session) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        // Update session tokens
        (req.session as any).accessToken = data.session.access_token;
        (req.session as any).refreshToken = data.session.refresh_token;
        
        return next();
      }

      return res.status(401).json({ message: "Unauthorized" });
    }

    // Attach user to request for downstream use
    (req as any).user = { id: user.id };

    next();
  } catch (error) {
    console.error("Authentication error:", error);
    res.status(401).json({ message: "Unauthorized" });
  }
};
