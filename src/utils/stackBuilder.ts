import { STACK_OPTIONS, type StackOption } from '../data/portfolioData';

export interface StackSelection {
  frontend: string;
  backend: string;
  database: string;
}

export interface StackBlueprint {
  frontend: StackOption;
  backend: StackOption;
  database: StackOption;
  architectureName: string;
  synergyNote: string;
  jsonPayload: string;
}

export function resolveStackBlueprint(selection: StackSelection): StackBlueprint {
  const frontend =
    STACK_OPTIONS.find((o) => o.layer === 'frontend' && o.id === selection.frontend) ??
    STACK_OPTIONS[0];
  const backend =
    STACK_OPTIONS.find((o) => o.layer === 'backend' && o.id === selection.backend) ??
    STACK_OPTIONS[3];
  const database =
    STACK_OPTIONS.find((o) => o.layer === 'database' && o.id === selection.database) ??
    STACK_OPTIONS[6];

  let architectureName = 'MODULAR FULL-STACK WEB APP';
  let synergyNote = 'Balanced client-server separation built for clean iteration and maintainability.';

  if (backend.id === 'socket-node' && frontend.id === 'react') {
    architectureName = 'REAL-TIME INTERACTIVE PLATFORM';
    synergyNote = 'Ideal for live rooms, collaborative canvases, and event-driven UI updates like Project 002.';
  } else if (frontend.id === 'html-css-js' && database.id === 'firebase') {
    architectureName = 'FAST ZERO-BUILD PROTOTYPE';
    synergyNote = 'Minimal client bundle paired with hosted cloud persistence for rapid concept validation.';
  } else if (backend.id === 'node-express' && database.id === 'mysql') {
    architectureName = 'STRUCTURED RELATIONAL WEB SYSTEM';
    synergyNote = 'Strong choice when predictable API contracts and relational table integrity come first.';
  } else if (backend.id === 'node-express' && database.id === 'mongodb') {
    architectureName = 'UNIFIED JAVASCRIPT DOCUMENT STACK';
    synergyNote = 'One language end-to-end with flexible JSON documents from React state straight to storage.';
  } else if (backend.id === 'rest-python' && database.id === 'mysql') {
    architectureName = 'DATA-FORWARD SERVICE ARCHITECTURE';
    synergyNote = 'Pairs clean Python business logic and scripting with structured relational queries.';
  }

  const jsonPayload = JSON.stringify(
    {
      blueprint: architectureName,
      layers: {
        frontend: frontend.label,
        backend: backend.label,
        database: database.label,
      },
      note: synergyNote,
    },
    null,
    2,
  );

  return {
    frontend,
    backend,
    database,
    architectureName,
    synergyNote,
    jsonPayload,
  };
}
