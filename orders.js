// ===== Sher Watches — order storage + email notification =====
//
// HOW THE EMAIL NOTIFICATION WORKS
// ---------------------------------
// This is a static website (no server), so it uses EmailJS (a free client-side
// email service) to send YOU an email whenever a customer places an order.
// You must create a free EmailJS account and fill in the 3 values below.
// Full step-by-step instructions are in README.md — section "Email setup".
//
const EMAILJS_CONFIG = {
  PUBLIC_KEY:  "YOUR_EMAILJS_PUBLIC_KEY",   // from EmailJS → Account → General
  SERVICE_ID:  "YOUR_EMAILJS_SERVICE_ID",   // from EmailJS → Email Services
  TEMPLATE_ID: "YOUR_EMAILJS_TEMPLATE_ID",  // from EmailJS → Email Templates
};

const ORDERS_KEY = "sher_watches_orders";

function getOrders(){
  try{ return JSON.parse(localStorage.getItem(ORDERS_KEY)) || []; }
  catch(e){ return []; }
}

function saveOrder(order){
  const orders = getOrders();
  orders.unshift(order); // newest first
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function buildOrderId(){
  const d = new Date();
  const stamp = d.getFullYear().toString().slice(-2) +
    String(d.getMonth()+1).padStart(2,"0") + String(d.getDate()).padStart(2,"0");
  const rand = Math.floor(1000 + Math.random()*9000);
  return `SW-${stamp}-${rand}`;
}

// Sends the order-notification email via EmailJS.
// Returns a promise; caller decides what to do on success/failure.
function sendOrderEmail(order){
  if(typeof emailjs === "undefined"){
    console.warn("EmailJS SDK not loaded — email not sent.");
    return Promise.resolve({ skipped:true });
  }
  if(EMAILJS_CONFIG.PUBLIC_KEY.startsWith("YOUR_")){
    console.warn("EmailJS not configured yet — see README.md 'Email setup'. Email not sent.");
    return Promise.resolve({ skipped:true });
  }

  const itemsText = order.items.map(i => `${i.name} × ${i.qty} — ${formatPKR(i.price * i.qty)}`).join("\n");

  const templateParams = {
    order_id: order.id,
    order_date: order.date,
    customer_name: order.customer.name,
    customer_phone: order.customer.phone,
    customer_email: order.customer.email || "—",
    customer_address: `${order.customer.address}, ${order.customer.city}`,
    order_items: itemsText,
    order_total: formatPKR(order.total),
  };

  return emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, templateParams, EMAILJS_CONFIG.PUBLIC_KEY);
}
