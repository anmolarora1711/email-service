import CONSTANTS from './config/constants.js';
import { app } from './app.js';

app.listen(CONSTANTS.PORT, () => {
  console.log(`Email service listening on port ${CONSTANTS.PORT}`);
});