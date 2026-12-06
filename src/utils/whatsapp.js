import { RESTAURANT_INFO } from '../data/restaurantData';

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export function buildOrderWhatsAppUrl({
  items,
  subtotal,
  deliveryFee,
  grandTotal,
  customer,
}) {
  const lines = [
    `*NEW ORDER — ${RESTAURANT_INFO.name}*`,
    `Location: ${RESTAURANT_INFO.shortAddress}`,
    '',
    '*Customer Details:*',
    `Name: ${customer.name.trim()}`,
    `Phone: ${customer.phone.trim()}`,
    `Delivery Address: ${customer.address.trim()}`,
    ...(customer.instructions?.trim()
      ? [`Special Instructions: ${customer.instructions.trim()}`]
      : []),
    '',
    '*Order Items:*',
    ...items.map((item, idx) => {
      const label = item.variant ? `${item.name} [${item.variant}]` : item.name;
      return `${idx + 1}. ${label} x ${item.quantity} @ ${formatINR(item.price)} = ${formatINR(
        item.price * item.quantity
      )}`;
    }),
    '',
    '*Order Summary:*',
    `Subtotal: ${formatINR(subtotal)}`,
    `Delivery Charge (Sample): ${deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}`,
    `*Grand Total: ${formatINR(grandTotal)}*`,
    '',
    '_Please confirm my order and estimated preparation/delivery time._',
  ];

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${RESTAURANT_INFO.whatsappRaw}?text=${encoded}`;
}

export function buildReservationWhatsAppUrl(reservation) {
  const lines = [
    `*TABLE RESERVATION REQUEST — ${RESTAURANT_INFO.name}*`,
    `Address: ${RESTAURANT_INFO.shortAddress}`,
    '',
    '*Guest Details:*',
    `Name: ${reservation.name.trim()}`,
    `Phone: ${reservation.phone.trim()}`,
    `Date: ${reservation.date}`,
    `Time: ${reservation.time}`,
    `Number of Guests: ${reservation.guests}`,
    ...(reservation.requests?.trim()
      ? [`Special Requests: ${reservation.requests.trim()}`]
      : []),
    '',
    '_Note: I understand this reservation is subject to confirmation by Engineering Restaurant._',
  ];

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${RESTAURANT_INFO.whatsappRaw}?text=${encoded}`;
}

export function buildDirectWhatsAppUrl(customText = '') {
  const text =
    customText ||
    `Hello ${RESTAURANT_INFO.name}, I would like to know more about your menu and dining options.`;
  return `https://wa.me/${RESTAURANT_INFO.whatsappRaw}?text=${encodeURIComponent(text)}`;
}
