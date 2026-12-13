import { FC, useEffect, useState } from 'react';
import { LuCheck, LuCopy, LuX } from 'react-icons/lu';

type CopyStatus = 'idle' | 'copied' | 'failed';

type CopyButtonProps = {
  text: string;
};

const statusMessages: Record<CopyStatus, string> = {
  idle: '',
  copied: 'Copied',
  failed: 'Copy failed',
};

const statusIcons = {
  idle: LuCopy,
  copied: LuCheck,
  failed: LuX,
};

export const CopyButton: FC<CopyButtonProps> = ({ text }) => {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const StatusIcon = statusIcons[status];

  useEffect(() => {
    if (status === 'idle') {
      return;
    }

    const timeoutId = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timeoutId);
  }, [status]);

  const copyText = async () => {
    setStatus('idle');

    try {
      // navigator.clipboard is undefined on insecure (non-HTTPS) origins
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label="Copy"
        onClick={copyText}
        className={`flex items-center gap-1.5 h-8 px-3 text-sm font-medium rounded-md border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400 motion-reduce:transition-none ${
          status === 'copied'
            ? 'border-transparent bg-origin-border bg-linear-to-r from-green-700 to-lime-500 text-gray-950 dark:text-neutral-950'
            : 'border-transparent bg-gray-500 text-white hover:bg-gray-800 dark:bg-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-500 dark:hover:text-white'
        }`}
      >
        <StatusIcon aria-hidden="true" />
        <span className="max-sm:hidden">
          {statusMessages[status] || 'Copy'}
        </span>
      </button>
      <span role="status" className="sr-only">
        {statusMessages[status]}
      </span>
    </>
  );
};
