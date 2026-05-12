/**
 * Logger utility for structured logging in tests and reports.
 * Helps in tracking test steps and debugging.
 */
export class Logger {
  private static readonly colors = {
    info: '\x1b[36m', // Cyan
    warn: '\x1b[33m', // Yellow
    error: '\x1b[31m', // Red
    step: '\x1b[32m', // Green
    reset: '\x1b[0m'
  };

  private static formatMessage(level: string, message: string): string {
    const timestamp = new Date().toISOString();
    const color = this.colors[level.toLowerCase() as keyof typeof this.colors] || this.colors.reset;
    return `${timestamp} [${color}${level.toUpperCase()}${this.colors.reset}]: ${message}`;
  }

  static info(message: string) {
    console.log(this.formatMessage('info', message));
  }

  static warn(message: string) {
    console.warn(this.formatMessage('warn', message));
  }

  static error(message: string) {
    console.error(this.formatMessage('error', message));
  }

  static step(stepNumber: number, message: string) {
    console.log(this.formatMessage('step', `Step ${stepNumber}: ${message}`));
  }
}
