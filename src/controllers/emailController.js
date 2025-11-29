import { renderTemplate } from '../services/templateService.js';
import { sendEmail } from '../services/emailService.js';
import { isValidEmail } from '../utils/validators.js';

async function sendEmailHandler(req, res) {
  const correlationId = req.header('x-correlation-id') || `corr-${Date.now()}`;

  try {
    const { category, to, subject, data } = req.body || {};

    // Basic validation
    if (!category || typeof category !== 'string') {
      return res.status(400).json({
        errorCode: 'VALIDATION_ERROR',
        message: 'category is required',
        details: { field: 'category' },
      });
    }

    if (!to || typeof to !== 'string' || !isValidEmail(to)) {
      return res.status(400).json({
        errorCode: 'VALIDATION_ERROR',
        message: "Valid 'to' email is required",
        details: { field: 'to' },
      });
    }

    if (!data || typeof data !== 'object') {
      return res.status(400).json({
        errorCode: 'VALIDATION_ERROR',
        message: "'data' object is required",
        details: { field: 'data' },
      });
    }

    const { html, text, defaultSubject } = await renderTemplate(category, data);

    const finalSubject = subject && subject.trim().length > 0 ? subject.trim() : defaultSubject;

    const result = await sendEmail({
      to,
      subject: finalSubject,
      html,
      text,
    });

    return res.status(200).json({
      status: 'sent',
      correlationId,
      messageId: result.messageId,
      previewUrl: result.previewUrl || undefined,
    });
  } catch (err) {
    console.error('Error in sendEmailHandler', {
      correlationId,
      error: err.message,
      stack: err.stack,
      code: err.code,
      details: err.details,
    });

    if (err.code === 'UNSUPPORTED_CATEGORY') {
      return res.status(400).json({
        errorCode: err.code,
        message: err.message,
        details: err.details,
        correlationId,
      });
    }
    if (err.code === 'VALIDATION_ERROR') {
      return res.status(400).json({
        errorCode: err.code,
        message: err.message,
        details: err.details,
        correlationId,
      });
    }
    return res.status(500).json({
      errorCode: 'INTERNAL_ERROR',
      message: 'Failed to send email',
      correlationId,
    })
  }
}

export {
  sendEmailHandler,
};