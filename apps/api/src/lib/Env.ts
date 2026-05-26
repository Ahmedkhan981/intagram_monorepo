
import { envSchema, type Env } from "@/validator";
import { ZodError } from "zod";

export const envConfig = (): Env => {
  try {
    const env = envSchema.parse(process.env);
    console.log("✅ Environment variables validated successfully!");
    return env;
  } catch (error) {
    console.error("❌ Invalid environment variables detected!");

    if (error instanceof ZodError) {
      console.error("\n📋 Validation errors:");
      for (const issue of error.issues) {
        console.error(`• ${issue.path.join(".")}: ${issue.message}`);
      }
    } else {
      console.error(error);
    }

    process.exit(1);
  }
};
