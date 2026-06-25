export class Logger {
  private static readonly colors = {
    info: '\x1b[36m',
    warn: '\x1b[33m',
    error: '\x1b[31m',
    step: '\x1b[32m',
    reset: '\x1b[0m',
  };

  private static formatMessage(level: string, message: string): string {
    const timestamp = new Date().toISOString();
    const color = this.colors[level.toLowerCase() as keyof typeof this.colors] || this.colors.reset;
    return `${timestamp} [${color}${level.toUpperCase()}${this.colors.reset}]: ${message}`;
  }

  static info(message: string): void {
    console.log(this.formatMessage('info', message));
  }

  static warn(message: string): void {
    console.warn(this.formatMessage('warn', message));
  }

  static error(message: string): void {
    console.error(this.formatMessage('error', message));
  }

  static step(stepNumber: number, message: string): void {
    console.log(this.formatMessage('step', `Step ${stepNumber}: ${message}`));
  }
}
