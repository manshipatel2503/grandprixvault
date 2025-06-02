type LogDetails = {
  message?: string | Error;
  additionalArgs?: unknown[];
};

const logAdditionalArgs = (args: unknown[]): void => {
  args.forEach((arg, index) => {
    console.log(`Argument ${index + 1}:`, arg);
  });
};

export const logDetails = ({ message, additionalArgs }: LogDetails): void => {
  console.log('>>> Log Details Start >>>');

  if (message) {
    console.log('Message:', message);
  }

  if (additionalArgs?.length) {
    console.log('>>> Additional arguments >>>');
    logAdditionalArgs(additionalArgs);
  }

  console.log('>>> Log Details End >>>');
};

// Convenience methods for different log levels
export const logger = {
  info: (message: string | Error, ...args: unknown[]): void => {
    logDetails({ message, additionalArgs: args });
  },

  error: (message: string | Error, ...args: unknown[]): void => {
    console.error('>>> Error Log Start >>>');
    logDetails({ message, additionalArgs: args });
    console.error('>>> Error Log End >>>');
  },

  warn: (message: string | Error, ...args: unknown[]): void => {
    console.warn('>>> Warning Log Start >>>');
    logDetails({ message, additionalArgs: args });
    console.warn('>>> Warning Log End >>>');
  },

  debug: (message: string | Error, ...args: unknown[]): void => {
    if (process.env.NODE_ENV === 'development') {
      console.debug('>>> Debug Log Start >>>');
      logDetails({ message, additionalArgs: args });
      console.debug('>>> Debug Log End >>>');
    }
  },
};
