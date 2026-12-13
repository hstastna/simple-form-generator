import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, jest } from '@jest/globals';
import { FC } from 'react';
import ts from 'typescript';
import { FormProvider, useFormContext } from '@/context/FormContext';
import { tailwindFormTheme } from '@/formThemes';
import { generateFormCode } from '@/generateFormCode';
import { formConfigSchema } from '@/schemas/formConfigSchema';
import { ResultTab } from '@/components/ResultTab/ResultTab';

const config = JSON.stringify({
  title: 'Handler form',
  items: [{ id: 'name', type: 'text', label: 'Name' }],
  buttons: [{ text: 'Clear', onClick: 'clear' }],
});

const presetDateConfig = JSON.stringify({
  title: 'Preset date form',
  items: [
    { id: 'start', type: 'date', label: 'Start', defaultValue: '2026-11-06' },
  ],
  buttons: [{ text: 'Clear', onClick: 'clear' }],
});

const attributeConfig = JSON.stringify({
  title: 'Attribute form',
  items: [
    { id: 'consent', type: 'radio', label: 'Consent', value: 'agreed' },
    {
      id: 'note',
      type: 'text',
      label: 'Note',
      required: true,
      'aria-describedby': 'note-hint',
    },
  ],
  buttons: [{ text: 'Send', type: 'submit' }],
});

const presetConfig = JSON.stringify({
  title: 'Preset form',
  items: [
    {
      id: 'plan',
      type: 'radio',
      label: 'Plan',
      options: [
        { value: 'basic', label: 'basic' },
        { value: 'pro', label: 'pro' },
      ],
    },
  ],
  buttons: [{ text: 'Send', type: 'submit' }],
});

const patternConfig = JSON.stringify({
  title: 'Pattern form',
  items: [{ id: 'code', type: 'text', label: 'Code', pattern: '[a-z]+' }],
  buttons: [{ text: 'Send', type: 'submit' }],
});

const fileConfig = JSON.stringify({
  title: 'File form',
  items: [
    { id: 'cv', type: 'file', label: 'CV', multiple: true },
    { id: 'token', type: 'hidden', value: 'abc' },
  ],
  buttons: [{ text: 'Send', type: 'submit' }],
});

const multipleSelectConfig = JSON.stringify({
  title: 'Multiple select form',
  items: [
    {
      id: 'colors',
      type: 'select',
      label: 'Colors',
      multiple: true,
      options: [
        { value: 'red', label: 'Red' },
        { value: 'green', label: 'Green' },
        { value: 'blue', label: 'Blue' },
      ],
    },
  ],
  buttons: [{ text: 'Send', type: 'submit' }],
});

const resetInputConfig = JSON.stringify({
  title: 'Reset input form',
  items: [
    { id: 'name', type: 'text', label: 'Name' },
    { id: 'undo', type: 'reset', value: 'Undo', onClick: 'logReset' },
  ],
  buttons: [],
});

const emailConfig = JSON.stringify({
  title: 'Email form',
  items: [{ id: 'mail', type: 'email', label: 'Mail' }],
  buttons: [{ text: 'Send', type: 'submit' }],
});

const dottedIdConfig = JSON.stringify({
  title: 'Dotted id form',
  items: [{ id: 'user.name', type: 'text', label: 'Name', required: true }],
  buttons: [{ text: 'Send', type: 'submit' }],
});

const semanticsConfig = JSON.stringify({
  title: 'Semantics form',
  items: [
    {
      id: 'plan',
      type: 'radio',
      label: 'Plan',
      options: [
        { value: 'basic', label: 'basic' },
        { value: 'pro', label: 'pro' },
      ],
      required: true,
    },
  ],
  buttons: [{ text: 'Send', type: 'submit' }],
});

const optionsConfig = JSON.stringify({
  title: 'Options form',
  items: [
    {
      id: 'plan',
      type: 'radio',
      label: 'Plan',
      options: [
        { value: 'basic', label: 'Basic', disabled: true },
        { value: 'pro', label: 'Pro', defaultChecked: true, required: true },
      ],
    },
  ],
  buttons: [{ text: 'Send', type: 'submit' }],
});

const disabledGroupConfig = JSON.stringify({
  title: 'Disabled group form',
  items: [
    {
      id: 'plan',
      type: 'radio',
      label: 'Plan',
      required: true,
      disabled: true,
      options: [{ value: 'basic', label: 'Basic' }],
    },
  ],
  buttons: [{ text: 'Send', type: 'submit' }],
});

const disabledFieldConfig = JSON.stringify({
  title: 'Disabled field form',
  items: [
    {
      id: 'nick',
      type: 'text',
      label: 'Nick',
      defaultValue: 'abc',
      disabled: true,
    },
    { id: 'name', type: 'text', label: 'Name' },
  ],
  buttons: [{ text: 'Send', type: 'submit' }],
});

const noIdConfig = JSON.stringify({
  title: 'No id form',
  items: [{ type: 'text', label: 'Name' }],
  buttons: [{ text: 'Send', type: 'submit' }],
});

const ariaLabelConfig = JSON.stringify({
  title: 'Aria label form',
  items: [
    {
      id: 'plan',
      type: 'radio',
      'aria-label': 'Plan',
      options: [{ value: 'basic', label: 'basic' }],
    },
  ],
  buttons: [{ text: 'Send', type: 'submit' }],
});

const parityConfig = JSON.stringify({
  title: 'Parity form',
  items: [
    { id: 'name', type: 'text', label: 'Name', required: true },
    { id: 'age', type: 'number', label: 'Age' },
    { id: 'start', type: 'date', label: 'Start', required: true },
    { id: 'end', type: 'date', label: 'End', defaultValue: '2026-11-06' },
    { id: 'mail', type: 'email', label: 'Mail', required: true },
    { id: 'at', type: 'time', label: 'At' },
    { id: 'tone', type: 'color', label: 'Tone' },
    { id: 'volume', type: 'range', label: 'Volume' },
    { id: 'cv', type: 'file', label: 'CV', required: true },
    { id: 'token', type: 'hidden', value: 'abc' },
    { id: 'ping', type: 'button', value: 'Ping' },
    { id: 'go', type: 'submit', value: 'Go' },
    { id: 'undo', type: 'reset' },
    { id: 'logo', type: 'image', src: '/go.png', alt: 'Go' },
    {
      id: 'country',
      type: 'select',
      label: 'Country',
      required: true,
      options: [
        { value: '', label: 'Choose a country' },
        { value: 'cz', label: 'Czechia' },
      ],
    },
    { id: 'bio', type: 'textarea', label: 'Bio', text: 'Hello' },
    { id: 'nick', type: 'text', 'aria-label': 'Nick', className: 'w-24' },
    { id: 'agree', type: 'checkbox', label: 'Agree', required: true },
    { id: 'solo', type: 'radio', label: 'Solo' },
    {
      id: 'plan',
      type: 'radio',
      label: 'Plan',
      required: true,
      options: [
        { value: 'basic', label: 'Basic' },
        { value: 'pro', label: 'Pro' },
      ],
    },
  ],
  buttons: [
    { text: 'Clear', onClick: 'clear' },
    { text: 'Reset', type: 'reset' },
    { text: 'Send', type: 'submit' },
  ],
});

const ConfigLoader: FC<{ json?: string }> = ({ json = config }) => {
  const { setJsonConfig } = useFormContext();

  return <button onClick={() => setJsonConfig(json)}>load config</button>;
};

const loadGeneratedForm = (json: string) => {
  const code = generateFormCode(
    formConfigSchema.parse(JSON.parse(json)),
    tailwindFormTheme
  );
  const { outputText } = ts.transpileModule(code, {
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.CommonJS,
    },
  });
  const exports: { GeneratedForm?: FC } = {};
  new Function('require', 'exports', outputText)(require, exports);

  return exports.GeneratedForm as FC;
};

const listTagsAndClasses = (root: Element) =>
  [...root.querySelectorAll('*')].map(
    (element) => `${element.tagName} ${element.getAttribute('class') ?? ''}`
  );

describe('ResultTab handler names', () => {
  it('runs the built-in action named in the JSON config', async () => {
    render(
      <FormProvider>
        <ConfigLoader />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    const input = await screen.findByLabelText<HTMLInputElement>('Name');
    fireEvent.change(input, { target: { value: 'typed text' } });
    expect(input.value).toBe('typed text');

    fireEvent.click(screen.getByText('Clear'));

    await waitFor(() => expect(input.value).toBe(''));
  });
});

describe('ResultTab date color', () => {
  it('restores the text color of a preset date after clear', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={presetDateConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    const input = await screen.findByLabelText('Start');
    fireEvent.change(input, { target: { value: '' } });
    expect(input.className).toBe(tailwindFormTheme.emptyDateInput);

    fireEvent.click(screen.getByText('Clear'));

    await waitFor(() =>
      expect(input.className).toBe(tailwindFormTheme.dateInput)
    );
  });
});

describe('ResultTab and the generated Tailwind CSS code', () => {
  it('render the same tags and classes after a failed submit', async () => {
    const { unmount } = render(
      <FormProvider>
        <ConfigLoader json={parityConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));
    fireEvent.click(await screen.findByText('Send'));
    await screen.findAllByRole('alert');

    const resultTitle = listTagsAndClasses(document.body).find((element) =>
      element.startsWith('H2 ')
    );
    const resultForm = listTagsAndClasses(screen.getByRole('form'));
    unmount();

    const GeneratedForm = loadGeneratedForm(parityConfig);
    render(<GeneratedForm />);

    fireEvent.click(screen.getByText('Send'));
    await screen.findAllByRole('alert');

    const [generatedTitle, ...generatedForm] = listTagsAndClasses(
      screen.getByRole('form')
    );

    expect(generatedTitle).toBe(resultTitle);
    expect(generatedForm).toEqual(resultForm);
  });
});

describe('ResultTab config attributes', () => {
  it('keeps the value and aria-describedby given in the JSON config', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={attributeConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    const radio = await screen.findByLabelText<HTMLInputElement>('Consent');
    expect(radio.value).toBe('agreed');

    const note = screen.getByLabelText<HTMLInputElement>(/^Note/);
    expect(note.getAttribute('aria-describedby')).toBe('note-hint');
  });

  it('adds the error id alongside the config aria-describedby', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={attributeConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    const note = await screen.findByLabelText<HTMLInputElement>(/^Note/);
    fireEvent.click(screen.getByText('Send'));

    await waitFor(() =>
      expect(note.getAttribute('aria-describedby')).toBe('note-hint note-error')
    );
  });
});

describe('ResultTab radio options', () => {
  it("applies each option's own attributes and adds the required mark to the legend", async () => {
    render(
      <FormProvider>
        <ConfigLoader json={optionsConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    const basic = await screen.findByLabelText<HTMLInputElement>('Basic');
    const pro = screen.getByLabelText<HTMLInputElement>('Pro');
    expect(basic.disabled).toBe(true);
    expect(basic.checked).toBe(false);
    expect(pro.checked).toBe(true);
    expect(pro.required).toBe(true);
    expect(document.querySelector('legend')?.textContent).toContain(
      '(required)'
    );
  });

  it('drops the required mark from a disabled group, as HTML skips it', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={disabledGroupConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    const basic = await screen.findByLabelText<HTMLInputElement>('Basic');
    expect(basic.disabled).toBe(true);
    expect(document.querySelector('legend')?.textContent).toBe('Plan');
  });
});

describe('ResultTab fallback id', () => {
  it('gives a field without an id the fallback field-<index>', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={noIdConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    expect((await screen.findByLabelText('Name')).id).toBe('field-0');
  });
});

describe('ResultTab radio submit', () => {
  it('submits the radio option the user picked', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={presetConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    await screen.findByLabelText('basic');

    fireEvent.click(screen.getByLabelText('pro'));
    fireEvent.click(screen.getByText('Send'));

    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: /JSON/ }).textContent
      ).toContain('"plan": "pro"')
    );
  });
});

describe('ResultTab native validation', () => {
  it('reports a pattern mismatch with the form error, not the browser', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={patternConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    const code = await screen.findByLabelText<HTMLInputElement>('Code');
    fireEvent.change(code, { target: { value: 'ABC123' } });
    fireEvent.click(screen.getByText('Send'));

    expect((await screen.findByRole('alert')).textContent).toBe(
      'Please match the requested format'
    );
  });
});

describe('ResultTab type mismatch', () => {
  it('reports an invalid email with the form error, not the browser', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={emailConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    const mail = await screen.findByLabelText<HTMLInputElement>('Mail');
    fireEvent.change(mail, { target: { value: 'jane.doe' } });
    fireEvent.click(screen.getByText('Send'));

    expect((await screen.findByRole('alert')).textContent).toBe(
      'Please enter an email address'
    );
  });
});

describe('ResultTab dotted id', () => {
  it('shows the error of a field whose id has a dot', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={dottedIdConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));
    fireEvent.click(await screen.findByText('Send'));

    expect((await screen.findByRole('alert')).id).toBe('user.name-error');
    expect(screen.getByLabelText(/Name/).getAttribute('aria-invalid')).toBe(
      'true'
    );
  });
});

describe('ResultTab parse error', () => {
  it('keeps the tab panel the result tab points at', async () => {
    render(
      <FormProvider>
        <ConfigLoader json="{ broken" />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toContain('Cannot render form');
    expect(screen.getByRole('tabpanel').id).toBe('panel-result');
  });
});

describe('ResultTab disabled field', () => {
  it('leaves the value of a disabled field out of the Form Data', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={disabledFieldConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));
    await screen.findByLabelText('Name');
    fireEvent.click(screen.getByText('Send'));

    const heading = await screen.findByText('Form Data');
    const formData = heading.closest('section')?.textContent;
    expect(formData).toContain('"name"');
    expect(formData).not.toContain('"nick"');
  });
});

describe('ResultTab file and hidden inputs', () => {
  it('submits the hidden value and lists the picked file names', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={fileConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    const cv = await screen.findByLabelText('CV');
    fireEvent.change(cv, {
      target: { files: [new File(['a'], 'cv.pdf'), new File(['b'], 'cv.txt')] },
    });
    fireEvent.click(screen.getByText('Send'));

    const heading = await screen.findByText('Form Data');
    const formData = heading.closest('section')?.textContent;
    expect(formData).toContain('"cv": [\n    "cv.pdf",\n    "cv.txt"\n  ]');
    expect(formData).toContain('"token": "abc"');
  });
});

describe('ResultTab multiple select', () => {
  it('lists the picked options as an array in the form data', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={multipleSelectConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    const colors = await screen.findByRole('listbox', { name: 'Colors' });
    screen.getByRole<HTMLOptionElement>('option', { name: 'Red' }).selected =
      true;
    screen.getByRole<HTMLOptionElement>('option', { name: 'Blue' }).selected =
      true;
    fireEvent.change(colors);
    fireEvent.click(screen.getByText('Send'));

    const heading = await screen.findByText('Form Data');
    expect(heading.closest('section')?.textContent).toContain(
      '"colors": [\n    "red",\n    "blue"\n  ]'
    );
  });
});

describe('ResultTab reset input', () => {
  it('asks before it resets the form, even with a custom handler name', async () => {
    const confirm = jest.spyOn(window, 'confirm').mockReturnValue(true);
    render(
      <FormProvider>
        <ConfigLoader json={resetInputConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    const name = await screen.findByLabelText<HTMLInputElement>('Name');
    fireEvent.change(name, { target: { value: 'Jane' } });
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));

    expect(confirm).toHaveBeenCalled();
    await waitFor(() => expect(name.value).toBe(''));
  });
});

describe('ResultTab field semantics', () => {
  it('links every radio option to the group error message', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={semanticsConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));
    await screen.findByLabelText('basic');

    fireEvent.click(screen.getByText('Send'));
    await screen.findByRole('alert');

    expect(
      screen.getByLabelText('basic').getAttribute('aria-describedby')
    ).toBe('plan-error');
    expect(screen.getByLabelText('pro').getAttribute('aria-describedby')).toBe(
      'plan-error'
    );
  });

  it('names a radio group from aria-label, keeps it off the "basic" option and renders no legend', async () => {
    render(
      <FormProvider>
        <ConfigLoader json={ariaLabelConfig} />
        <ResultTab />
      </FormProvider>
    );

    fireEvent.click(screen.getByText('load config'));

    expect(
      await screen.findByRole('radiogroup', { name: 'Plan' })
    ).not.toBeNull();
    expect(document.querySelector('legend')).toBeNull();
    expect(
      screen.getByLabelText('basic').getAttribute('aria-label')
    ).toBeNull();
  });
});
