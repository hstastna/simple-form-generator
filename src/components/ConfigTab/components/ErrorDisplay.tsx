import { FC } from 'react';
import { ErrorContent } from './ErrorContent';

export const validationErrorsId = 'config-validation-errors';

type ErrorDisplayProps = {
  error: string | null;
};

// role="status" only announces changes while the region is already in the DOM
export const ErrorDisplay: FC<ErrorDisplayProps> = ({ error }) => (
  <div
    id={validationErrorsId}
    role="status"
    className={
      error
        ? `
          mt-6 p-3
          rounded-md
          text-red-800 dark:text-red-100
          bg-red-200 dark:bg-red-900
        `
        : 'sr-only'
    }
  >
    {error ? <ErrorContent error={error} /> : 'Configuration is valid'}
  </div>
);
