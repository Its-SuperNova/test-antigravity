import type { Session, User } from "@/lib/auth";

declare module "better-auth" {
  interface Session {
    user: User & {
      role: string;
    };
  }
  
  interface User {
    role: string;
  }
}
