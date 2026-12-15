import { signal } from '@angular/core';
import { DatasetContext } from '../../models/dataset-context';
import { CheckResult } from '../../models/issue-definition';

type CheckFn = (context: DatasetContext) => CheckResult;

// Like the Python autochecks: a check is a module named after its script,
// assets/checks/<script>.js, that exports run(context). The deployment provides them.
const loadedChecks = signal<Map<string, CheckFn | null> | null>(null);

// A check that could not be loaded or that failed shows as "could not run".
function couldNotRun(): CheckResult {
  return { result: null, warning: null, additionalInfo: { no_result: true } } as CheckResult;
}

async function importCheck(script: string): Promise<CheckFn | null> {
  try {
    if (!/^[\w-]+$/.test(script)) {
      throw new Error('invalid script name');
    }
    const url = new URL(`assets/checks/${script}.js`, document.baseURI).href;
    const module = await import(/* @vite-ignore */ url);
    if (typeof module.run !== 'function') {
      throw new Error('the module has no run function');
    }
    return module.run;
  } catch (error) {
    console.error(`[Checks] Could not load check '${script}':`, error);
    return null;
  }
}

export async function loadChecks(scripts: string[]): Promise<void> {
  const names = [...new Set(scripts.filter(Boolean))];
  const checks = await Promise.all(names.map(importCheck));
  loadedChecks.set(new Map(names.map((name, i) => [name, checks[i]])));
}

function runCheck(name: string, run: CheckFn | null, context: DatasetContext): CheckResult {
  if (!run) {
    return couldNotRun();
  }
  try {
    return run(context);
  } catch (error) {
    console.error(`[Checks] Check '${name}' failed:`, error);
    return couldNotRun();
  }
}

export function runChecks(context: DatasetContext | null): Map<string, CheckResult> | null {
  const checks = loadedChecks();
  if (!context || !checks) {
    return null;
  }
  return new Map([...checks].map(([name, run]) => [name, runCheck(name, run, context)]));
}
