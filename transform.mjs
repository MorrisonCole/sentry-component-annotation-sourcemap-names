// Runs the annotation transform on app/login-button.tsx and prints the `names` of the source map it returns.
import fs from 'node:fs';
import { createComponentNameAnnotateHooks } from '@sentry/bundler-plugins/loader-utils';

const file = 'app/login-button.tsx';
const result = await createComponentNameAnnotateHooks([], false).transform(fs.readFileSync(file, 'utf8'), file);
console.log('annotated:', result.code.includes('data-sentry-component'));
console.log('map.names:', JSON.stringify(result.map.names));
