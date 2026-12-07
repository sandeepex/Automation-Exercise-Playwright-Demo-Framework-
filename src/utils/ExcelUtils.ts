
import * as XLSX from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';

export type TestData = Record<string, unknown>;

export class ExcelUtils {

    private static readonly DATA_PATH = path.resolve(
        process.cwd(),
        'test-data'
    );

    static getTestData(
        specFile: string,
        testTitle: string
    ): TestData {

        if (!fs.existsSync(this.DATA_PATH)) {
            throw new Error('Test data directory not found');
        }

        // Get current test file name
        const specName = path.basename(specFile)
            .replace(/\.spec\.[^.]+$/i, '')
            .toLowerCase();

        // Automatically find matching Excel file
        const excelFiles = fs.readdirSync(this.DATA_PATH)
            .filter(file =>
                /\.(xlsx|xls|xlsm)$/i.test(file) &&
                path.parse(file).name.toLowerCase() === specName
            );

        if (excelFiles.length !== 1) {
            throw new Error(
                `Expected one Excel file for "${specName}", found ${excelFiles.length}`
            );
        }

        const filePath = path.join(
            this.DATA_PATH,
            excelFiles[0]
        );

        const workbook = XLSX.readFile(filePath, {
            cellDates: true
        });

        // Automatically select first non-empty worksheet
        let rows: TestData[] = [];

        for (const sheetName of workbook.SheetNames) {

            const worksheet = workbook.Sheets[sheetName];

            if (!worksheet) continue;

            const sheetData = XLSX.utils.sheet_to_json<TestData>(
                worksheet,
                {
                    defval: null,
                    raw: false,
                    blankrows: false
                }
            );

            if (sheetData.length > 0) {
                rows = sheetData;
                break;
            }
        }

        if (rows.length === 0) {
            throw new Error(`No test data found in ${excelFiles[0]}`);
        }

        // Match Excel row with Playwright test title
        const testCaseRow = rows.find(row => {

            const testCaseKey = Object.keys(row).find(
                key => key.trim().toLowerCase() === 'testcase'
            );

            if (!testCaseKey) return false;

            return String(row[testCaseKey]).trim().toLowerCase()
                === testTitle.trim().toLowerCase();
        });

        if (testCaseRow) {
            return testCaseRow;
        }

        // If Excel contains only one data row, use it automatically
        if (rows.length === 1) {
            return rows[0];
        }

        throw new Error(
            `No Excel row matches test title: "${testTitle}"`
        );
    }
}
