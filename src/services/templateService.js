import path from 'path';
import { fileURLToPath } from 'url';
import ejs from 'ejs';
import CATEGORIES from '../config/emailCategory.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const templatesDir = path.join(__dirname, '..', 'templates');

function validateCategory(category) {
  if (!CATEGORIES[category]) {
    const supported = Object.keys(CATEGORIES);
    const err = new Error(`Unsupported category: ${category}`);
    err.code = 'UNSUPPORTED_CATEGORY';
    err.details = { supported };
    throw err;
  }
}

function validateDataFields(category, data) {
  const cfg = CATEGORIES[category];
  const missing = [];
  for (const field of cfg.requiredFields) {
    if (data[field] === undefined || data[field] === null) {
      missing.push(fields);
    }
  }
  if (missing.length) {
    const err = new Error(`Missing required data fields: ${missing.join(', ')}`);
    err.code = 'VALIDATION_ERROR';
    err.details = { missingFields: missing };
    throw err;
  }
}

async function renderTemplate(category, data) {
  validateCategory(category);
  validateDataFields(category, data);

  const cfg = CATEGORIES[category];
  const templatePath = path.join(templatesDir, cfg.template);

  // Render HTML
  const html = await ejs.renderFile(templatePath, data, {
    async: true,
  });

  const text = html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

  return {
    html,
    text,
    defaultSubject: cfg.defaultSubject,
  };
}

export {
  renderTemplate
};