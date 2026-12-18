# Survey Campaign Builder

A simplified survey campaign builder. Configure a survey from **Content** and **Styling** tabs and see a **live mobile preview** that updates instantly, with no Save button.

**Live demo:** https://survey-campaign-builder-five.vercel.app/
**Repository:** https://github.com/Sahill1122/survey-campaign-builder

## Features

**Content tab**
- Number of survey pages (1 to 10). Each page is one question, and changing the number adds or removes questions.
- Per question: title, subtitle, dynamic options (add and delete, minimum 2), additional comments toggle, conditional logic and submit button text.
- Optional Thank You page: media upload (PNG, JPG, JPEG, GIF, Lottie), title, subtitle, CTA text and redirect.

**Styling tab**
- Appearance: background color, per-corner radius, display delay, backdrop color and opacity.
- Title, subtitle, selected, unselected and comment box styling (colors, font, size, weight, style, alignment, margins).
- Option list: 4 layouts (radio, checkbox, filled, alternative), height, spacing, radius.
- CTA button, cross button (4 styles and custom icon upload) and Thank You page styling.

**Live mobile preview**
- Popup over a dimmed backdrop inside a phone frame.
- Selectable options, comment input, working logic, Thank You page with image or playing Lottie animation.
- Responsive layout with an Edit/Preview switch on small screens.

## Tech Stack

- React 19 with functional components and hooks
- JavaScript (ES modules)
- Vite
- Tailwind CSS v4 (editor UI) and inline styles (preview)
- lottie-react (Lottie playback)
- lucide-react (icons)
- State management: Context API with `useReducer`

## Setup Instructions

Requirements: Node.js 18 or higher.

```bash
git clone YOUR-GITHUB-LINK
cd survey-campaign-builder
npm install
npm run dev
```

Open http://localhost:5173.

Other commands:

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # run the linter
```

## Folder Structure

```
src/
├── context/        SurveyContext.jsx      Provider and useSurvey hook
├── state/          initialState.js        Default content and styles
│                   reducer.js             All state updates
├── components/
│   ├── layout/     EditorPanel, PreviewPanel
│   ├── content/    IntroSection, QuestionSection, OptionsEditor,
│   │               LogicEditor, ThankYouSection, ContentTab
│   ├── styling/    TextStyleEditor, ButtonStyleEditor, AppearanceStyles,
│   │               OptionListStyles, CrossButtonStyles, ThankYouStyles, StylingTab
│   ├── preview/    PhoneFrame, SurveyPopup, QuestionView, ThankYouView,
│   │               CrossButton, PreviewButton
│   └── ui/         Reusable controls (Toggle, ColorInput, NumberInput,
│                   Select, FourSidesInput, FileUpload, Accordion, ...)
├── utils/          styleHelpers.js        Style objects to CSS
├── App.jsx
└── main.jsx
```

## Architecture

- **Single source of truth:** one state object holds the survey content and all styles. Editor components dispatch actions and the preview only reads the state, so it updates instantly.
- **Generic styling action:** `SET_STYLE` takes a `path` array (for example `['title', 'color']`), so one reducer case handles every styling field.
- **Reusable editors:** `TextStyleEditor` and `ButtonStyleEditor` are reused for title, subtitle, options, comment box, CTA and Thank You elements.
- **Stable IDs:** every question, option and logic rule has a unique id used as the React key and for logic targets.

## Assumptions

- Maximum of 10 survey pages, to keep the editor and preview usable.
- "Alternative layout" is a two-column grid. "Filled option" has no bullet, so the whole box acts as the option.
- Title and subtitle styling apply to all questions, as the task defines one styling section for each.
- Logic is functional in the preview: on Submit, the first rule matching the selected option decides the next page.
- Data is not persisted after a refresh (not required by the task).

## Deployment

Deployed on Vercel: https://survey-campaign-builder-git-main-sahil-projects2.vercel.app/