/**
 * CONCEPT: STATIC UTILITY PATTERN (Central Logger)
 * Why: 
 * When running hundreds of parallel or automated tests, standard `console.log()` outputs 
 * get scattered and are extremely difficult to read or filter. 
 * This class provides formatted, colored console logging to instantly identify steps, warnings, 
 * and errors without needing to instantiate any objects (`Logger.info("...")`).
 * 
 * Under the hood:
 * - Uses ANSI escape color codes to print high-contrast, color-coded tags in the terminal.
 * - Formats timestamps automatically for temporal analysis of test performance.
 */
export class Logger {
  
  // CONCEPT: ANSI ESCAPE COLOR CODES
  // Why: Terminal screens support special escape characters to toggle text colors dynamically.
  // Codes:
  // - '\x1b[36m' initiates Cyan.
  // - '\x1b[33m' initiates Yellow.
  // - '\x1b[31m' initiates Red.
  // - '\x1b[32m' initiates Green.
  // - '\x1b[0m' resets the color scheme back to terminal default (CRITICAL to avoid coloring the entire subsequent console stream!).
  private static readonly colors = {
    info: '\x1b[36m',  // Cyan
    warn: '\x1b[33m',  // Yellow
    error: '\x1b[31m', // Red
    step: '\x1b[32m',  // Green
    reset: '\x1b[0m'   // Reset code
  };

  /**
   * Method Name: formatMessage
   * Under the hood: 
   * 1. Fetches current system time in ISO 8601 string format (e.g., "2026-05-19T03:00:00.000Z").
   * 2. Extracts the matching color escape code based on the logging level.
   * 3. Concatenates the timestamp, the colored level tag, and the message, followed by the reset code.
   */
  private static formatMessage(level: string, message: string): string {
    const timestamp = new Date().toISOString();
    const color = this.colors[level.toLowerCase() as keyof typeof this.colors] || this.colors.reset;
    return `${timestamp} [${color}${level.toUpperCase()}${this.colors.reset}]: ${message}`;
  }

  /**
   * Info logging - used for standard trace outputs and navigation flows (Cyan)
   */
  static info(message: string) {
    console.log(this.formatMessage('info', message));
  }

  /**
   * Warning logging - used for non-fatal irregularities (Yellow)
   * Streams to 'console.warn' (stderr standard error stream)
   */
  static warn(message: string) {
    console.warn(this.formatMessage('warn', message));
  }

  /**
   * Error logging - used for failed locator actions or broken step assertions (Red)
   * Streams to 'console.error' (stderr standard error stream)
   */
  static error(message: string) {
    console.error(this.formatMessage('error', message));
  }

  /**
   * Step logging - used for high-level step sequencing (Green)
   */
  static step(stepNumber: number, message: string) {
    console.log(this.formatMessage('step', `Step ${stepNumber}: ${message}`));
  }
}

