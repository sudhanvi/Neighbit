// In a real production app, this module would be configured to send logs
// to a third-party service like Sentry, LogRocket, or Datadog.

enum LogLevel {
    INFO = "INFO",
    WARN = "WARN",
    ERROR = "ERROR",
}

const log = (level: LogLevel, message: string, context?: object) => {
    const timestamp = new Date().toISOString();
    
    // For now, we'll just log to the console in a structured way.
    // In production, you'd replace this with your logging service's SDK.
    console.log(JSON.stringify({
        timestamp,
        level,
        message,
        ...context,
    }));
};

export const logger = {
    info: (message: string, context?: object) => log(LogLevel.INFO, message, context),
    warn: (message: string, context?: object) => log(LogLevel.WARN, message, context),
    error: (message: string, context?: object) => log(LogLevel.ERROR, message, context),
};
