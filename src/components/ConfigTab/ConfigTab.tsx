'use client';

import { FC } from 'react';
import { useFormContext } from '@/context/FormContext';
import { useIsDarkMode } from '@/hooks/useIsDarkMode';
import { ErrorDisplay, validationErrorsId } from './components/ErrorDisplay';
import { StorageButtons } from './components/StorageButtons';
import CodeMirror, { EditorView } from '@uiw/react-codemirror';
import { json } from '@codemirror/lang-json';

const editorInstructionsId = 'form-config-editor-instructions';
const editorHintId = 'form-config-editor-hint';

export const ConfigTab: FC = () => {
  const { jsonConfig, setJsonConfig, parseError } = useFormContext();
  const isDarkMode = useIsDarkMode();

  return (
    <div id="panel-config" role="tabpanel" aria-labelledby="tab-config">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Form Configuration</h2>
          <p
            id={editorInstructionsId}
            className="text-sm text-gray-600 dark:text-gray-400"
          >
            Enter your form configuration in JSON format below:
          </p>
        </div>
        <StorageButtons />
      </div>

      <div className="relative">
        <CodeMirror
          value={jsonConfig}
          // an aria-label prop would land on the wrapper div, which is never focused
          extensions={[
            json(),
            EditorView.contentAttributes.of({
              'aria-label': 'JSON Form Configuration Editor',
              'aria-describedby': `${editorInstructionsId} ${editorHintId} ${validationErrorsId}`,
              'aria-invalid': parseError ? 'true' : 'false',
            }),
          ]}
          className="h-128 border border-gray-500 rounded-md overflow-auto text-sm focus-within:[outline-style:auto] focus-within:outline-offset-2 [&_.cm-editor.cm-focused]:outline-none! [&_.cm-content]:py-3! [&_.cm-gutters]:border-none! [&_.cm-gutters]:bg-white! dark:border-gray-400 dark:[&_.cm-editor]:bg-neutral-950! dark:[&_.cm-gutters]:bg-neutral-950! dark:[&_.cm-activeLine]:bg-neutral-900! dark:[&_.cm-activeLineGutter]:bg-neutral-900!"
          theme={isDarkMode ? 'dark' : 'light'}
          onChange={setJsonConfig}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              (event.target as HTMLElement).blur();
            }
          }}
          basicSetup={{
            lineNumbers: true,
            foldGutter: true,
            highlightActiveLine: true,
            tabSize: 2,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: true,
            highlightSelectionMatches: true,
          }}
        />

        <div
          id={editorHintId}
          className="mt-4 text-sm text-gray-600 dark:text-gray-400"
        >
          <kbd className="px-1.5 py-0.5 bg-gray-200 border border-gray-300 text-gray-700 rounded dark:bg-neutral-800 dark:border-neutral-600 dark:text-neutral-300">
            Tab
          </kbd>{' '}
          to indent,{' '}
          <kbd className="ml-1 max-sm:ml-0 px-1.5 py-0.5 bg-gray-200 border border-gray-300 text-gray-700 rounded dark:bg-neutral-800 dark:border-neutral-600 dark:text-neutral-300">
            Shift+Tab
          </kbd>{' '}
          to unindent,{' '}
          <kbd className="ml-1 max-sm:ml-0 px-1.5 py-0.5 bg-gray-200 border border-gray-300 text-gray-700 rounded dark:bg-neutral-800 dark:border-neutral-600 dark:text-neutral-300">
            Esc
          </kbd>{' '}
          to exit the editor
        </div>
      </div>

      <ErrorDisplay error={parseError} />
    </div>
  );
};
