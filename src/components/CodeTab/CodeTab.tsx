'use client';

import { FC, KeyboardEvent, useState } from 'react';
import CodeMirror, { EditorView } from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { javascript, tsxLanguage } from '@codemirror/lang-javascript';
import { NodeProp } from '@lezer/common';
import { codeVariants } from '@/constants';
import { useFormContext } from '@/context/FormContext';
import { generateFormCode } from '@/generateFormCode';
import { generateFormHtml } from '@/generateFormHtml';
import { useIsDarkMode } from '@/hooks/useIsDarkMode';
import { getNextTabIndex } from '@/utils';
import { CopyButton } from './components/CopyButton';

const codeHintId = 'form-code-hint';

// @lezer/javascript pairs only "</" with ">", so "<div>" got no bracket match
const tsxWithTagPairs = [
  tsxLanguage.configure({
    props: [
      NodeProp.closedBy.add({
        JSXStartTag: ['JSXEndTag', 'JSXSelfCloseEndTag'],
      }),
      NodeProp.openedBy.add({
        JSXEndTag: ['JSXStartTag', 'JSXStartCloseTag'],
        JSXSelfCloseEndTag: ['JSXStartTag'],
      }),
    ],
  }),
  javascript({ jsx: true, typescript: true }).support,
];

export const CodeTab: FC = () => {
  const { formConfig, parseError } = useFormContext();
  const isDarkMode = useIsDarkMode();
  const [activeVariant, setActiveVariant] = useState(codeVariants[0]);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const nextIndex = getNextTabIndex(event.key, index, codeVariants.length);

    if (nextIndex === undefined) {
      return;
    }

    event.preventDefault();
    document.getElementById(`tab-code-${codeVariants[nextIndex].id}`)?.focus();
  };

  if (parseError || !formConfig) {
    return (
      <div id="panel-code" role="tabpanel" aria-labelledby="tab-code">
        <div className="p-6 bg-red-200 dark:bg-red-900 rounded-md" role="alert">
          <h2 className="text-xl font-semibold text-red-800 dark:text-red-100 mb-2">
            Cannot generate code
          </h2>
          <p className="text-red-800 dark:text-red-100">
            Please fix the JSON errors in the Config tab.
          </p>
        </div>
      </div>
    );
  }

  const isHtml = activeVariant.id === 'html';
  const code = isHtml
    ? generateFormHtml(formConfig)
    : generateFormCode(formConfig, activeVariant.theme);

  return (
    <div id="panel-code" role="tabpanel" aria-labelledby="tab-code">
      <h2 className="text-xl font-semibold">Form Code</h2>

      <p
        id={codeHintId}
        className="text-sm text-pretty mb-4 text-gray-600 dark:text-gray-400"
      >
        {isHtml ? (
          'Plain HTML of your form. The browser validates it on submit. Event handlers not included.'
        ) : (
          <>
            React + TypeScript component.{' '}
            <code
              className="
                px-1.5 py-0.5
                rounded border border-gray-300 dark:border-neutral-600
                whitespace-nowrap text-gray-700 dark:text-neutral-300
                bg-gray-200 dark:bg-neutral-800
              "
            >
              react-hook-form
            </code>{' '}
            package
            {activeVariant.requirement &&
              ` + ${activeVariant.requirement}`}{' '}
            required.
          </>
        )}
      </p>

      <div
        className="
          overflow-hidden
          rounded-md border border-gray-500 dark:border-gray-400
          has-[.cm-focused]:outline-offset-2
          has-[.cm-focused]:[outline-style:auto]
        "
      >
        <div className="flex items-center gap-2 px-2 bg-gray-600 dark:bg-neutral-800">
          <div
            role="tablist"
            aria-label="Code variants"
            className="flex grow self-end overflow-x-auto pt-2"
          >
            {codeVariants.map((variant, index) => {
              const isActive = variant === activeVariant;

              return (
                <button
                  key={variant.id}
                  id={`tab-code-${variant.id}`}
                  type="button"
                  role="tab"
                  aria-controls={`panel-code-${variant.id}`}
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveVariant(variant)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className={`
                    shrink-0 px-4 py-2
                    first:rounded-tl-md last:rounded-tr-md
                    leading-5 font-medium
                    bg-size-[100%_4px] bg-top bg-no-repeat
                    focus-visible:outline-2 focus-visible:-outline-offset-2
                    transition-all motion-reduce:transition-none
                    ${
                      isActive
                        ? `
                          pt-2.5 pb-1.5
                          text-base text-green-700 dark:text-green-400
                          bg-white dark:bg-neutral-950
                          bg-linear-to-r from-green-700 to-lime-500
                          focus-visible:outline-green-700
                          dark:focus-visible:outline-green-400
                        `
                        : `
                          text-sm text-white dark:text-neutral-300
                          dark:hover:text-white
                          bg-gray-500 hover:bg-gray-800
                          dark:bg-neutral-700 dark:hover:bg-neutral-500
                          focus-visible:outline-white
                        `
                    }
                  `}
                >
                  {variant.label}
                </button>
              );
            })}
          </div>

          <span
            className="
              ml-auto max-sm:hidden
              font-mono text-sm text-gray-300 dark:text-neutral-300
            "
          >
            {isHtml ? 'GeneratedForm.html' : 'GeneratedForm.tsx'}
          </span>
          <CopyButton text={code} />
        </div>

        <CodeMirror
          id={`panel-code-${activeVariant.id}`}
          role="tabpanel"
          aria-labelledby={`tab-code-${activeVariant.id}`}
          value={code}
          height="100%"
          readOnly
          extensions={[
            isHtml ? html() : tsxWithTagPairs,
            EditorView.contentAttributes.of({
              'aria-label': isHtml
                ? 'Generated HTML code'
                : 'Generated React code',
              'aria-describedby': codeHintId,
            }),
          ]}
          className="
            h-116.5 overflow-auto
            rounded-b-md
            text-sm
            [&_.cm-editor.cm-focused]:outline-none!
            dark:[&_.cm-editor]:bg-neutral-950!
            [&_.cm-content]:py-3!
            [&_.cm-gutters]:border-none! [&_.cm-gutters]:bg-white!
            dark:[&_.cm-gutters]:bg-neutral-950!
            [&_.cm-activeLine]:bg-gray-200!
            dark:[&_.cm-activeLine]:bg-neutral-800!
            [&_.cm-activeLineGutter]:bg-gray-200!
            dark:[&_.cm-activeLineGutter]:bg-neutral-800!
            [&_.cm-focused_.cm-matchingBracket]:text-neutral-950!
            [&_.cm-focused_.cm-matchingBracket]:bg-fuchsia-500!
          "
          theme={isDarkMode ? 'dark' : 'light'}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              (event.target as HTMLElement).blur();
            }
          }}
          basicSetup={{
            lineNumbers: true,
            foldGutter: true,
            closeBrackets: false,
            autocompletion: false,
          }}
        />
      </div>
    </div>
  );
};
