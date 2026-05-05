"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const dotenv = require("dotenv");
const core_1 = require("@nestjs/core");
const seed_module_1 = require("./seed.module");
const seed_service_1 = require("./seed.service");
async function bootstrap() {
    dotenv.config();
    if (process.env.NODE_ENV === "production") {
        throw new Error("SEED is disabled in production.");
    }
    const app = await core_1.NestFactory.createApplicationContext(seed_module_1.SeedModule, {
        logger: ["log", "error", "warn"],
    });
    try {
        const seedService = app.get(seed_service_1.SeedService);
        const result = await seedService.run();
        console.log("✅ Seed done:", result);
    }
    finally {
        await app.close();
        console.log("✅ Seed context closed");
    }
}
bootstrap().catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map