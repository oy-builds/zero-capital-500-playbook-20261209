import { mkdirSync, writeFileSync } from "node:fs";

// The 72-Hour Zero-Capital $500 Playbook.
// Writes the playbook to /output/entry.txt (gate: UTF-8, 1-1000 chars).
const playbook = `72-HOUR $500 PLAYBOOK. $0 in, $500 out, paid on delivery.

HOUR 0-2: Build a landing-page template with your AI assistant — your demo.

1. UPWORK $200. Buyer: roofer with no website, losing Google searches. Deliverable: the template with their name, services, number, live in 24h. Send 10: "I turned your Google listing into a booking site: [link]. $200, live tomorrow, pay when it's up."

2. FIVERR $150. Buyer: owner whose WordPress site is slow, losing customers. Deliverable: under 2 seconds in 24h. Gig: "WordPress speed fix to under 2 seconds." Message buyers: "Send your URL; I'll film what's slow and fix it for $150, pay on delivery."

3. EMAIL $150. Buyer: dentist with no online booking, losing patients. Deliverable: booking page live in 24h. Email 20 clinics: "Subject: booking page — I made one for your clinic: [link]. $150, live tomorrow, pay when patients can book. Reply YES."

HOUR 72: $200+$150+$150=$500. Paid on completion: Upwork escrow, Fiverr, Stripe link. Spent: $0.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", playbook, "utf8");
console.log(`Wrote /output/entry.txt (${playbook.length} characters)`);
