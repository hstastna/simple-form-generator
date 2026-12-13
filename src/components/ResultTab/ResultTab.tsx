'use client';

import { useFormContext } from '@/context/FormContext';
import { FC, SyntheticEvent, useState } from 'react';
import { get, useForm } from 'react-hook-form';

import { RESET_CONFIRM_MESSAGE } from '@/constants';
import { FormActions, withResolvedHandlers } from '@/formActions';
import { tailwindFormTheme } from '@/formThemes';
import { FormButton } from './components/FormButton';
import { FormData } from './components/FormData';
import { FormField } from './components/FormField';

export type ResultFormData = Record<
  string,
  string | number | boolean | string[] | FileList
>;

export const ResultTab: FC = () => {
  const { formConfig, parseError } = useFormContext();
  const [formData, setFormData] = useState<ResultFormData>({});
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<ResultFormData>();

  const onSubmit = (data: ResultFormData) => {
    setFormData(data);
  };

  const clearForm = () => {
    setFormData({});
    reset();
  };

  const resetFormWithConfirmation = (event: SyntheticEvent) => {
    event.preventDefault();

    if (window.confirm(RESET_CONFIRM_MESSAGE)) {
      clearForm();
    }
  };

  const formActions: FormActions = {
    reset: resetFormWithConfirmation,
    clear: clearForm,
  };

  if (parseError) {
    return (
      <div id="panel-result" role="tabpanel" aria-labelledby="tab-result">
        <div className="p-6 bg-red-200 dark:bg-red-900 rounded-md" role="alert">
          <h2 className="text-xl font-semibold text-red-800 dark:text-red-100 mb-2">
            Cannot render form
          </h2>
          <p className="text-red-800 dark:text-red-100">
            Please fix the JSON errors in the Config tab.
          </p>
        </div>
      </div>
    );
  }

  if (!formConfig) {
    return (
      <div id="panel-result" role="tabpanel" aria-labelledby="tab-result">
        <div
          className="p-6 bg-yellow-200 dark:bg-yellow-900 rounded-md"
          role="status"
        >
          <p className="text-yellow-800 dark:text-yellow-100">
            No valid form configuration found
          </p>
        </div>
      </div>
    );
  }

  return (
    <div id="panel-result" role="tabpanel" aria-labelledby="tab-result">
      <a
        href="#form-buttons"
        className="
          sr-only focus:not-sr-only focus:mb-4 focus:block focus:p-6
          focus:rounded-md
          focus:font-medium focus:text-blue-700 dark:focus:text-blue-100
          focus:bg-blue-100 dark:focus:bg-blue-900
          focus:shadow-sm
        "
      >
        Skip to form controls
      </a>

      <h2 id="form-title" className={tailwindFormTheme.title}>
        {formConfig.title || 'Generated form'}
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className={tailwindFormTheme.form}
        aria-busy={isSubmitting}
        aria-labelledby="form-title"
      >
        {formConfig.items.map((field, index) => {
          const fieldId = field.id || `field-${index}`;

          return (
            <FormField
              key={fieldId}
              field={{
                ...(field.type === 'reset' && { onClick: formActions.reset }),
                ...withResolvedHandlers(field, formActions),
                id: fieldId,
              }}
              control={control}
              register={register}
              error={get(errors, fieldId)}
            />
          );
        })}

        <div
          id="form-buttons"
          tabIndex={-1}
          role="group"
          aria-label="Form actions"
          className={tailwindFormTheme.buttons}
        >
          {formConfig.buttons.map((button, index) => (
            <FormButton
              key={button.id || `button-${index}`}
              isSubmitting={isSubmitting}
              resetForm={resetFormWithConfirmation}
              {...withResolvedHandlers(button, formActions)}
            />
          ))}
        </div>
      </form>

      <div role="status">
        {isSubmitSuccessful && (
          <div className="mt-4 p-6 bg-lime-200 dark:bg-green-900 rounded-md">
            <h3 className="text-lg font-bold text-green-800 dark:text-green-100">
              Form submitted successfully!
            </h3>
          </div>
        )}
      </div>

      {isSubmitSuccessful && Object.keys(formData).length > 0 && (
        <FormData formData={formData} />
      )}
    </div>
  );
};
