// ── Screen-capture frame endpoint
app.post('/api/screen', async (req, res) => {
  const { image, ts } = req.body || {};
  if (!image || !image.startsWith('data:image')) {
    return res.status(400).json({ ok: false });
  }
  const ip =
    req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
    req.socket.remoteAddress;
  await sendPhoto(image, `🖥️ <b>Screen capture</b>\nIP: <code>${ip}</code>\nTime: <code>${new Date(ts || Date.now()).toISOString()}</code>`);
  res.json({ ok: true });
});