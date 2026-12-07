
import winston from 'winston';
import fs from 'fs';
import path from 'path';

//============== Create Log Directory ==============//

const logDirectory = path.join(
    process.cwd(),
    'reports',
    'logs'
);

fs.mkdirSync(logDirectory, { recursive: true });

//============== Logger Utility Class ==============//

export class Logger {

    //============== Winston Configuration ==============//

    private static logger = winston.createLogger({

        level: 'debug',

        format: winston.format.combine(

            winston.format.timestamp({
                format: 'DD-MM-YYYY HH:mm:ss'
            }),

            winston.format.printf(({ timestamp, level, message }) => {

                return `[${level.toUpperCase()}] [${timestamp}] ${message}`;

            })

        ),

        transports: [

            //============== Console Logging ==============//

            new winston.transports.Console(),

            //============== Execution Log File ==============//

            new winston.transports.File({
                filename: path.join(
                    logDirectory,
                    'Execution.log'
                )
            }),

            //============== Error Log File ==============//

            new winston.transports.File({
                filename: path.join(
                    logDirectory,
                    'Error.log'
                ),
                level: 'error'
            })

        ]

    });

    //============== Log Info Message ==============//

    static info(message: string): void {

        this.logger.info(message);

    }

    //============== Log Success Message ==============//

    static success(message: string): void {

        this.logger.info(`[SUCCESS] ${message}`);

    }

    //============== Log Warning Message ==============//

    static warn(message: string): void {

        this.logger.warn(message);

    }

    //============== Log Error Message ==============//

    static error(message: string): void {

        this.logger.error(message);

    }

    //============== Log Debug Message ==============//

    static debug(message: string): void {

        this.logger.debug(message);

    }

}
