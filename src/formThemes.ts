export type FormTheme = Record<
  | 'title'
  | 'form'
  | 'field'
  | 'textNumDateRow'
  | 'textAreaRow'
  | 'labelCell'
  | 'labelBeforeControl'
  | 'labelAfterControl'
  | 'requiredMark'
  | 'requiredText'
  | 'controlCell'
  | 'textNumDateInput'
  | 'dateInput'
  | 'emptyDateInput'
  | 'colorInput'
  | 'rangeInput'
  | 'select'
  | 'textArea'
  | 'checkboxRow'
  | 'checkbox'
  | 'radioRow'
  | 'radioOptionRow'
  | 'radio'
  | 'legend'
  | 'error'
  | 'buttons'
  | 'button'
  | 'submitButton',
  string
>;

const defineFormTheme = <const T extends FormTheme>(theme: T) => theme;

export const tailwindFormTheme = defineFormTheme({
  title: 'text-xl font-bold mb-4',
  form: 'space-y-5',
  field: 'relative mb-4 w-full',
  textNumDateRow: 'grid gap-1 items-center w-full',
  textAreaRow: 'grid gap-1 items-baseline w-full',
  labelCell: 'wrap-break-word',
  labelBeforeControl: 'mr-1.5 block text-sm font-medium',
  labelAfterControl: 'ml-1.5 block text-sm font-medium',
  requiredMark: 'ml-1 text-red-600 dark:text-red-400',
  requiredText: 'sr-only',
  controlCell: 'w-full',
  textNumDateInput:
    'p-3 block w-full border border-gray-500 rounded dark:border-gray-400 placeholder:text-gray-500 dark:placeholder:text-gray-400',
  dateInput:
    'p-3 block w-full border border-gray-500 rounded dark:border-gray-400 placeholder:text-gray-500 dark:placeholder:text-gray-400 scheme-light-dark',
  emptyDateInput:
    'p-3 block w-full border border-gray-500 rounded dark:border-gray-400 placeholder:text-gray-500 dark:placeholder:text-gray-400 scheme-light-dark text-gray-500 dark:text-gray-400',
  colorInput:
    'p-1 block h-12.5 w-20 border border-gray-500 rounded dark:border-gray-400 scheme-light-dark',
  rangeInput: 'block w-full scheme-light-dark',
  select:
    'p-3 block w-full border border-gray-500 rounded dark:border-gray-400 scheme-light-dark',
  textArea:
    'p-3 block w-full border border-gray-500 rounded dark:border-gray-400 placeholder:text-gray-500 dark:placeholder:text-gray-400',
  checkboxRow: 'flex items-center',
  checkbox: 'h-4 w-4',
  radioRow: 'flex items-center',
  radioOptionRow: 'mb-1 flex items-center',
  radio: 'h-4 w-4 border border-gray-400 focus:ring-blue-500',
  legend: 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2',
  error: 'mt-1 text-sm text-red-600 dark:text-red-400',
  buttons: 'flex justify-end space-x-3',
  button:
    'px-5 py-2 block rounded-md bg-gray-500 font-medium text-white transition-colors hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 motion-reduce:transition-none dark:bg-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-500 dark:hover:text-white dark:focus-visible:outline-green-400 enabled:cursor-pointer',
  submitButton:
    'px-5 py-2 block rounded-md bg-green-700 font-medium text-white transition-colors hover:bg-green-600 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 motion-reduce:transition-none dark:bg-green-500 dark:text-neutral-950 dark:hover:bg-[#00ff00] dark:hover:text-neutral-950 dark:focus-visible:outline-green-400 enabled:cursor-pointer',
});
