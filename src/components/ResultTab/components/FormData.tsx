import { FC } from 'react';
import { ResultFormData } from '../ResultTab';

type FormDataProps = {
  formData: ResultFormData;
};

export const FormData: FC<FormDataProps> = ({ formData }) => (
  <section
    className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700"
    aria-labelledby="form-data-heading"
  >
    <h3 id="form-data-heading" className="text-xl font-bold mb-4">
      Form Data
    </h3>

    <pre
      className="
        overflow-x-auto p-4
        rounded border border-gray-500 dark:border-gray-400
        text-sm
      "
      role="region"
      aria-label="Submitted form data in JSON format"
      tabIndex={0}
    >
      {JSON.stringify(
        formData,
        (_, value) =>
          value instanceof FileList
            ? [...value]
            : value instanceof File
              ? value.name
              : value,
        2
      )}
    </pre>
  </section>
);
