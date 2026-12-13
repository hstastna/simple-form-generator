## Simple Form Generator

<p align="center">
  <img src="./public/fox-image.png" alt="Simple Form Generator" width="400">
</p>

Simple Form Generator is an app for you to generate forms for your apps, based on a specified JSON configuration. You write the JSON config, try out your form right away, and copy its code straight into your own project.

**🚀 Live app: [form.hstastna.com](https://form.hstastna.com/)**, self-deployed with [Kamal](https://kamal-deploy.org/).

The application consists of three tabs:

- _Config_ – to add the form configuration in JSON format
- _Result_ – to display the form
- _Code_ – to copy the form as a React + TypeScript component or as plain HTML

The generator uses Tailwind CSS and is quite well adapted also for your mobile phone screen.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

This project uses [`next/font`](https://nextjs.org/docs/app/getting-started/fonts) to automatically optimize and load [Inter](https://fonts.google.com/specimen/Inter), a Google font.

## Tabs

The _Config_ tab validates the configuration on every change in its editor, `CodeMirror` from the [@uiw/react-codemirror](https://uiwjs.github.io/react-codemirror/) package. It checks both the JSON syntax and the configuration values, and displays any errors below the editor.

The _Config_ tab can show two buttons that save the current configuration to the browser's `localStorage` or remove it from there. This way, you can easily control which configuration the browser keeps. When you open the app for the first time, neither button is displayed. After a page refresh, the _Config_ tab displays the saved configuration, or the default config example if nothing is saved. Each button appears only when its action is possible:

- _Save to browser_ - appears when the editor content differs from the saved configuration, or from the default config example if nothing is saved. It saves the content even when it is invalid, so you can come back later and fix the JSON.
- _Remove from browser_ - appears while a configuration is saved. Clicking it deletes the saved configuration but keeps the editor content. The default config example appears after the next page refresh.

If no error occurs after specifying the configuration, you can click on _Result_ tab to see the result.
You can test your forms by entering the values into appropriate fields.

The _Result_ tab validates the form data with the [React Hook Form](https://react-hook-form.com/) library.

The _Code_ tab has three subtabs:

- _Unstyled_ - shows the component without the classes of the _Result_ tab.
- _Tailwind CSS_ - displays the component with the same Tailwind CSS classes as the _Result_ tab. This code requires Tailwind CSS v4.1 or later in your project.
- _HTML_ - represents the form as plain HTML, without the classes of the _Result_ tab and without event handlers. The browser validates this form on submit.

## JSON format

The JSON configuration object consists of three main keys:

`title` - represents the main title of the form

`items` - the actual form fields. Their `type` accepts every HTML input type, plus `textarea` and `select`:

- Text: `text`, `email`, `password`, `search`, `tel`, `url`, `textarea`
- Numbers: `number`, `range`
- Dates and times: `date`, `time`, `datetime-local`, `month`, `week`
- Choices: `checkbox`, `radio`, `select`
- Color and file pickers: `color`, `file`
- Hidden value: `hidden`
- Buttons: `button`, `submit`, `reset`, `image`

`buttons` - form buttons of type: `button`, `submit`, `reset`

The JSON configuration entered in the _Config_ tab is validated by using [Zod](https://zod.dev/). You can find the specific schemas defined in the _src/schemas_ directory. Most of the common html attributes for `input`, `textarea`, `select` and `button` HTML elements are accepted. Keys are passed to React as they are: `value` and `checked` pin the control, while `defaultValue` and `defaultChecked` preset it and leave it editable.

## Radio groups

A `radio` item renders one `<fieldset>`, and its `label` becomes the `legend`. Each entry of `options` is one `<input type="radio">` and accepts the same attributes as in HTML, plus a `label` for its visible text:

```json
{
  "id": "plan",
  "type": "radio",
  "label": "Plan",
  "options": [
    { "value": "basic", "label": "Basic" },
    { "value": "pro", "label": "Pro", "defaultChecked": true },
    { "value": "team", "label": "Team", "disabled": true }
  ]
}
```

Keys set on the `radio` item apply to every option, and an option's own key wins. These item keys are exceptions:

- `aria-label` and `aria-labelledby` - are set on the `<fieldset>`, not on the options.
- `autoFocus` - is set only on the first option.
- `"disabled": true` - disables every option, even an option with `"disabled": false`.

The id of an option without `id` defaults to `<id>-<index>`. As in HTML, `required` on any option makes the whole group required.

## Select boxes

A `select` item renders one `<select>`, and each entry of `options` is one `<option>` with its HTML attributes, plus a `label` for its visible text.

As in React, `defaultValue` on the `select` presets the chosen option and `value` pins it, so options take no `selected` key. With `multiple`, both take a list of values.

## Event handlers

Fields and buttons accept the `onClick`, `onChange`, `onFocus`, `onBlur`, `onMouseDown`, `onMouseUp`, `onKeyDown` and `onKeyUp` keys. Since JSON cannot hold a function, the value is the _name_ of a handler:

```json
{ "text": "Clear", "onClick": "clear" }
```

The _Result_ tab implements two handlers:

- `reset` - asks for a confirmation, then restores the form to the defaults from your config. Every button or input with `"type": "reset"` calls it by default, without an `onClick` key.
- `clear` - restores the form right away, with no confirmation. It runs only where a handler key names it.

Both also clear the submitted _Form Data_ output.

Any other handler passes validation but has no implementation in the _Result_ tab, so it does nothing while you are testing the form. Two exceptions: `onChange` and `onBlur` on fields are validated, but they never run in the _Result_ tab, because React Hook Form handles those two events.

The _Unstyled_ and _Tailwind CSS_ subtabs of the _Code_ tab generate a `handlers` object with a stub for every handler name in your config, ready for your own code. `reset` and `clear` are already implemented. Field `onChange` and `onBlur` handlers are passed in the `register` options of React Hook Form.

## Getting started

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Unit tests

To run the unit tests, run:

```bash
npm test
```

## Further improvements/coming soon:

Lots of improvements can still be done, for example:

- add more subtabs to the _Code_ tab: a React component in plain JavaScript, a matching CSS stylesheet for the _HTML_ subtab, or a React component styled with styled components
- make the data entered in the generated forms persistent while switching between the tabs, even before clicking on Submit button (can be useful when playing with the various data and setting the proper JSON attributes to make the inputs work as expected)
- enable the [React Compiler](https://react.dev/learn/react-compiler) (`reactCompiler: true` in `next.config.ts` + `babel-plugin-react-compiler`) for automatic memoization
- extract repeated Tailwind CSS class combinations into custom utilities with `@utility`
- add detailed documentation and examples for advanced usage
- add internationalization (i18n) support for multiple languages
- implement a drag-and-drop interface for building forms
- enhance the UI/UX with more themes and customization options
- provide a library of pre-built form templates

I appreciate your interest and support as I continue to enhance and expand this project. Enjoy using the Simple Form Generator! 🦊💖
