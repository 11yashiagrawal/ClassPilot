import { loadConfigOrExit } from '@classpilot/config';
import { createApp } from './app.js';

const { apiPort } = loadConfigOrExit();

createApp().listen(apiPort, (error) => {
  if (error) throw error;
  console.log(`API listening on http://localhost:${apiPort}`);
});
