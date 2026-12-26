export const catalog=[
['web-development','Web development','Turn visits into enquiries','A focused site for a service business needs a clear offer, examples of completed work and a short route to contact.','Plan the pages around questions customers ask before calling.','Build mobile layouts, enquiry forms and searchable page titles.','Test calls, WhatsApp links and form delivery on a phone.',0],
['custom-software-development','Custom software','Replace a manual workflow','When a spreadsheet moves between departments, changes get lost. Map one recurring task from first entry to final report.','Identify roles, approvals and exceptions.','Prototype the main screen with sample records.','Reconcile sample reports against your existing process.',5],
['pos-software-pakistan','Offline POS software in Pakistan','Keep selling through outages','A local sales register lets shops record transactions without waiting for broadband. Plan around the hardware at each counter.','Confirm scanner, printer and operating system compatibility.','Import products and test cash sales, discounts and returns.','Practice end-of-day reconciliation and restore a test backup.',2],
['inventory-management-software','Inventory management','Know what is on the shelf','Stock control starts with consistent product codes, units and opening balances. Decide who can receive, transfer or adjust goods.','Clean duplicate SKUs and agree on units of measure.','Set reorder levels and record every adjustment.','Compare a physical count with the closing stock report.',5],
['whatsapp-ai-chatbot','WhatsApp AI assistants','Answer routine questions','A useful assistant answers from approved information and sends uncertain or sensitive requests to a human.','Collect product information, returns terms and opening hours.','Define escalation rules and connect the chosen channel.','Test missing answers and review provider charges before launch.',3],
['ecommerce-development','E-commerce development','Build a reliable checkout','A product catalogue needs accurate variants, delivery rules and a checkout customers can finish on a small screen.','Map variants, availability and delivery zones.','Choose a payment provider and configure order updates.','Test a purchase, cancellation and refund with sandbox data.',5],
['website-maintenance','Website maintenance','Keep critical journeys working','Agree on maintenance coverage for your stack, especially forms, payments and third-party integrations.','Inventory dependencies and confirm backup access.','Test changes on a staging copy before release.','Record checks and document a rollback plan.',5],
['managed-hosting','Domains and managed hosting','Move without losing email','Hosting migration involves the website, DNS records, mailboxes and renewal ownership. A move starts with an inventory.','Document domain ownership and active email records.','Copy the site and verify certificates before switching DNS.','Monitor the new site and test inbound and outbound mail.',4],
['local-cpanel','Local cPanel solutions','Manage an on-site server','For teams hosting internal applications, local infrastructure can offer direct control. Check power, connectivity and administration needs first.','Size storage and define account permissions.','Plan licensing, patch windows and off-site backups.','Test restoration and hand over an operator checklist.',5]
] as const
export const plans=[
['Landing page',100,'3–5 business days','starter-landing-page','Starter Landing Page'],
['Multi-page website',400,'Scope review','web-development','Multi-Page'],
['Offline POS',150,'5–7 business days','desktop-software','Custom Desktop'],
['AI assistant',150,'4–6 business days','ai-assistant','Basic AI'],
['Managed hosting',50,'24–48 hours','managed-infrastructure','Managed Infrastructure'],
['Custom project',0,'Scope review','custom-quote','Custom Enterprise']
] as const
export const extra=['case-studies','consultation','project-tracker','website-health']


export const details = [
  [
    "What should visitors do next?",
    "For a consultancy, a visitor might arrive through a search for one service. We give that service its own page with examples, a clear description of the work and a short enquiry form. A business with one offer may only need a landing page.",
    "Bring your logo, service list, photos and examples of common enquiries. We can map existing URLs to the new pages so saved links still work.",
    "5,7"
  ],
  [
    "From request to approval",
    "Consider a purchase request. A member of staff enters the items, a manager reviews the total and accounts exports approved requests. A returned request keeps the reason for revision so staff can correct it without starting again.",
    "Share a blank form and a sample report with private information removed. We use them to define required fields, access rights and what should happen if two people edit a record.",
    "3,8"
  ],
  [
    "What happens at closing time?",
    "A cashier can record a sale, issue a receipt and process a return against the original transaction. A shift summary separates cash, discounts and returns so a supervisor can reconcile the drawer.",
    "List your counters, printer models and barcode formats. If branches need to share stock, we scope synchronisation separately from offline billing.",
    "3,1"
  ],
  [
    "Track stock between locations",
    "When a warehouse dispatches ten units and a branch receives nine, the transfer should show the outstanding unit. A movement history helps the team trace the discrepancy before adjusting the balance.",
    "Provide a sample product list with units, locations and reorder levels. We can plan a stock import, count sheets and a low-stock report for each location.",
    "2,5"
  ],
  [
    "When should a person take over?",
    "An assistant can answer questions about opening hours or explain a published return policy. If someone requests an exception, it can collect the order reference and pass the conversation to a staff member for review.",
    "Choose a channel and share approved answers, languages and staff availability. We can test ambiguous questions together and agree on what the assistant should say outside office hours.",
    "5,0"
  ],
  [
    "From product selection to delivery",
    "A shopper choosing a shirt needs to see which sizes are in stock, the delivery fee for their area and the final total before placing an order. Staff need the selected variant and delivery details on the same order record.",
    "Prepare product photos, variant prices, delivery zones and return rules. Payment options and shipping integrations depend on the providers you use.",
    "3,4"
  ],
  [
    "What gets checked after an update?",
    "A homepage can load normally while an enquiry form silently stops delivering messages. A maintenance checklist can include a test enquiry, a mobile navigation check and a review of broken links after each release.",
    "Identify your most important pages and preferred maintenance window. Agree on reporting frequency, response times and which changes need a separate estimate.",
    "7,0"
  ],
  [
    "Plan the switch before changing DNS",
    "A business can move its website while keeping its current email provider. We separate the records used for the website from those used for mail and keep the previous destination available during the transition.",
    "Bring a list of domains, renewal dates and active mail services. The handover should identify who owns each account, where backups are stored and how to reverse the change.",
    "6,8"
  ],
  [
    "Who will manage the server?",
    "An organisation hosting several internal sites may need separate accounts for each department. We can plan storage quotas, administrator roles and backup schedules so a change to one site is easier to isolate.",
    "Confirm the hardware, network access, power backup and staff responsible for updates. The scope should account for licence costs and a test restore of one account.",
    "7,1"
  ]
] as const
