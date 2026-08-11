const { z } = require('zod');
const Waitlist = require('../models/Waitlist');

const joinSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
});

async function join(req, res, next) {
  try {
    const { email } = joinSchema.parse(req.body);
    // Upsert instead of insert: same success response whether the email is
    // new or already on the list, so this endpoint can't be used to probe
    // which addresses have already signed up.
    await Waitlist.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
    res.status(201).json({ success: true, data: { email } });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: { message: 'Please enter a valid email address.' },
      });
    }
    next(err);
  }
}

module.exports = { join };
