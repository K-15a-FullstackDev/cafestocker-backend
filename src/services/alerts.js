const twilio = require("twilio");

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

async function sendLowStockSMS(item) {
  const msg = `LOW STOCK: ${item.name} (SKU: ${item.sku}) is at ${item.quantity} ${item.unit}. Threshold: ${item.threshold}.`;
  return client.messages.create({
    body: msg,
    from: process.env.TWILIO_FROM,
    to: process.env.OWNER_PHONE,
  });
}

module.exports = { sendLowStockSMS };
