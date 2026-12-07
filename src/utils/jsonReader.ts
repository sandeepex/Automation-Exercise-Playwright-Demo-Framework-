
import fs from 'node:fs';
import path from 'node:path';
import { ENV } from '../../config/env';

export class TestDataReader {

    static getCredentials() {

        const filePath = ENV.TEST_DATA_PATH;

        if (!filePath) {
            throw new Error(
                'TEST_DATA_PATH is missing in .env file'
            );
        }

        const absolutePath = path.resolve(filePath);

        if (!fs.existsSync(absolutePath)) {
            throw new Error(
                `JSON file not found: ${absolutePath}`
            );
        }

        try {
            const jsonData = fs.readFileSync(absolutePath, 'utf-8');

            return JSON.parse(jsonData);

        } catch (error) {
            throw new Error(
                `Failed to read or parse JSON file: ${error}`
            );
        }
    }
}
