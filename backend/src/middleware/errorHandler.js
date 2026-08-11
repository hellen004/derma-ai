function notFoundHandler(req, res) {
  res.status(404).json({ success: false, error: { message: 'Route not found.' } });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const isProd = process.env.NODE_ENV === 'production';

  console.error('[error]', {
    path: req.originalUrl,
    method: req.method,
    userId: req.user ? req.user.uid : undefined,
    message: err.message,
    ...(isProd ? {} : { stack: err.stack }),
  });

  res.status(status).json({
    success: false,
    error: {
      message: status === 500 && isProd ? 'Something went wrong.' : err.message,
    },
  });
}

module.exports = { notFoundHandler, errorHandler };
