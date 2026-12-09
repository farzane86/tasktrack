# TaskTrack

A small task manager built with React, TypeScript and Tailwind CSS.

## Features

- Add tasks with a title, priority and due date
- Mark tasks as done and delete them
- Search by title and filter by status
- Overdue tasks are highlighted
- Tasks are saved in `localStorage`, so they survive a page refresh
- Responsive layout, works with Persian and English titles (`dir="auto"`)

## Getting started

```bash
npm install
npm run dev        # start the dev server
npm test           # run the tests
npm run build      # type check and production build
```

## Project structure

```
src/
  types.ts                  shared types and label maps
  lib/tasks.ts              pure helpers: filterTasks, isOverdue (unit tested)
  hooks/useLocalStorage.ts  generic hook that keeps state in localStorage
  components/
    Modal.tsx               <dialog> wrapper (showModal, Esc and backdrop click)
    TaskForm.tsx            form with a single state object
    TaskItems.tsx           task list
  App.tsx                   state, search and filter
```

## Technical notes

- `strict` TypeScript with `verbatimModuleSyntax`; the filter, priority and form values are typed unions.
- The visible list is derived from state during render instead of being stored separately.
- Filtering logic lives in `lib/` so it can be tested without React.

## Roadmap

- Sorting and pagination
- Multiple pages with React Router
- Real API and authentication
