import { FC, useRef } from 'react';
import { flushSync } from 'react-dom';
import { LuSave, LuTrash2 } from 'react-icons/lu';
import { DEFAULT_FORM_CONFIG } from '@/constants';
import { canAccessStorage, useFormContext } from '@/context/FormContext';

const buttonClassName =
  'shrink-0 flex items-center gap-1.5 h-8 px-3 text-sm font-medium rounded-md bg-gray-500 text-white transition-colors hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 motion-reduce:transition-none dark:bg-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-500 dark:hover:text-white dark:focus-visible:outline-green-400';

export const StorageButtons: FC = () => {
  const { jsonConfig, savedConfig, saveConfig, removeSavedConfig } =
    useFormContext();
  const saveButtonRef = useRef<HTMLButtonElement>(null);
  const removeButtonRef = useRef<HTMLButtonElement>(null);

  // the clicked button disappears, so focus moves to the other one
  const saveToBrowser = () => {
    flushSync(saveConfig);
    removeButtonRef.current?.focus();
  };

  const removeFromBrowser = () => {
    flushSync(removeSavedConfig);
    saveButtonRef.current?.focus();
  };

  return (
    <div className="ml-auto self-end flex flex-wrap justify-end gap-2 empty:hidden">
      {jsonConfig !== (savedConfig ?? DEFAULT_FORM_CONFIG) &&
        canAccessStorage() && (
          <button
            ref={saveButtonRef}
            type="button"
            onClick={saveToBrowser}
            className={buttonClassName}
          >
            <LuSave aria-hidden="true" />
            Save to browser
          </button>
        )}
      {savedConfig !== null && (
        <button
          ref={removeButtonRef}
          type="button"
          onClick={removeFromBrowser}
          className={buttonClassName}
        >
          <LuTrash2 aria-hidden="true" />
          Remove from browser
        </button>
      )}
    </div>
  );
};
