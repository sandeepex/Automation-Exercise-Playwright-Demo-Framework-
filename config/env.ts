
import dotenv from 'dotenv';

dotenv.config({ override: true });

export const ENV = {
    BASE_URL: process.env.BASE_URL || '',
    BROWSER: process.env.BROWSER || 'chromium',
    HEADLESS: process.env.HEADLESS === 'true',
    WORKERS: Number(process.env.WORKERS || 1),

    FULLY_PARALLEL: process.env.FULLY_PARALLEL === 'true',

    TEST_TIMEOUT: Number(process.env.TEST_TIMEOUT || 60000),
    EXPECT_TIMEOUT: Number(process.env.EXPECT_TIMEOUT || 10000),
    ACTION_TIMEOUT: Number(process.env.ACTION_TIMEOUT || 15000),
    NAVIGATION_TIMEOUT: Number(process.env.NAVIGATION_TIMEOUT || 30000),
    RETRIES: Number(process.env.RETRIES || 0),

    CI: process.env.CI === 'true',
    
};
