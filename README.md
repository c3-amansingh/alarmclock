# alarmClock

A minimal alarm clock application for the C3 Agentic AI Platform (8.11). It stores alarms in a C3 `Alarm` Type and shows them in a React interface built with Vite, Tailwind CSS and shadcn/ui. You can list, add, delete and toggle alarms.

## Layout

```
alarmClock/
  alarmClock.c3pkg.json            # package manifest
  config/UiService.Config/         # serves the built front end as a single-page app
  src/entity/Alarm.c3typ           # the Alarm entity type (label, time, enabled)
  data/Alarm/Alarm.csv             # seed alarms
  ui/                              # Vite + React + TypeScript front end
    src/AlarmClock.tsx             # the page
    src/lib/c3.ts                  # data client (c3Read / c3Write)
    src/components/ui/             # shadcn/ui components
    content/                       # built bundle served by C3 (committed)
```

## Develop

Requires Node (LTS) and npm. From `ui/`:

```
npm install
npm run dev      # local preview; interface only, no backend, so the alarm list stays empty
npm run test     # vitest, renders the page against a mocked client
npm run build    # writes the bundle to ui/content
```

Rebuild before deploying and commit `ui/content`. Without a built bundle the platform serves the default C3 Console instead of this app.

## Deploy

**Single-node environment:** connect the C3 AI VS Code extension to the environment, then run Start Application with Root package `alarmClock`. Open the app from the Apps page in C3 Studio.

**Shared environment:** push this package to a GitHub branch, build an artifact from it under Releases in C3 Studio, then create the application from that artifact.

## Notes

- The data client resolves `api/8/<Type>/<action>` relative to where the app is served, so no environment address is hardcoded.
- The extension warns that `config/UiService.Config/DEFAULT.json` should be named `UiService.Config.json`. It is still `DEFAULT.json`; rename it if the warning becomes an error.
