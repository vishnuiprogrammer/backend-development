const { createLogger, format, transports } = require('winston');
const { combine, timestamp, printf, colorize } = format;

// Define format: timestamp:LEVEL:message
const customFormat = printf(({ timestamp, level, message, stack }) => {
    const logContent = stack || message;
    return `${timestamp}:${level}:${logContent}`;
});

const logger = createLogger({
    level: 'debug',
    transports: [
        new transports.File({
            filename: 'logs/app.log',
            format: combine(
                timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
                customFormat
            )
        }),
        new transports.Console({
            format: combine(
                timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
                colorize({ all: true }), // Apply Color
                customFormat
            )
        })
    ]
});

module.exports = logger;
