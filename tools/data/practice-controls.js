"use strict";

// Controls and destination links inside the synthetic training workspace.
window.FtthRegistry = [
  {
    id: "TREE-01",
    system: "BSS Tree",
    title: "ADF Action TT / SR Details",
    route: "bss-tree",
    source: "fieldBssTree",
    controls: [
      {"label":"ADF Action TT","type":"Button","destination":"TREE-01","auditId":"TREE-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Data and voice down","type":"Button","destination":"TREE-01","auditId":"TREE-01-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Wrong card and port","type":"Button","destination":"TREE-01","auditId":"TREE-01-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "UH-01",
    system: "Unified Home",
    title: "Unified Home",
    route: "unified-home",
    source: "fieldUnifiedHome",
    controls: [
      {"label":"Trouble Ticket","type":"Link","destination":"LAB-ADF-01","auditId":"UH-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "LAB-ADF-01",
    system: "ADF",
    title: "Trouble Ticket · Complaint Search",
    route: "unified-home",
    source: "fieldAdfForm",
    controls: [
      {"label":"Search","type":"Button","destination":"LAB-ADF-01","auditId":"LAB-ADF-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Reset","type":"Button","destination":"LAB-ADF-01","auditId":"LAB-ADF-01-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Create Complain","type":"Button","destination":"LAB-ADF-01","auditId":"LAB-ADF-01-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "BILL-02",
    system: "BSS",
    title: "Billing · Account List",
    route: "billing",
    source: "fieldBillingAccount",
    controls: [
      {"label":"Account List","type":"Tab","destination":"BILL-02","auditId":"BILL-02-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Account Code","type":"Button","destination":"BILL-03","auditId":"BILL-02-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "BILL-03",
    system: "BSS",
    title: "Billing · Resources and Transactions",
    route: "billing",
    source: "fieldBillingResources",
    controls: [
      {"label":"Balance Info","type":"Tab","destination":"BILL-03","auditId":"BILL-03-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Free Resource","type":"Tab","destination":"BILL-03","auditId":"BILL-03-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Recharge Log","type":"Tab","destination":"BILL-03","auditId":"BILL-03-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "C360-01",
    system: "Customer 360",
    title: "Subscriber Search",
    route: "customers",
    source: "cst",
    controls: [
      {"label":"Customer ID / Service / Account / ONT Serial","type":"Input","destination":"C360-01","auditId":"C360-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Search","type":"Button","destination":"C360-01","auditId":"C360-01-02","source":"cstProfileSearch","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Mock Customer","type":"Button","destination":"C360-03","auditId":"C360-01-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Customer row","type":"Button","destination":"C360-02","auditId":"C360-01-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "C360-02",
    system: "Customer 360",
    title: "Customer 360",
    route: "customer",
    source: "cst",
    controls: [
      {"label":"Overview","type":"Tab","destination":"C360-02","auditId":"C360-02-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Subscriber Information","type":"Tab","destination":"C360-02","auditId":"C360-02-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Account Information","type":"Tab","destination":"C360-02","auditId":"C360-02-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Port Status","type":"Tab","destination":"C360-02","auditId":"C360-02-04","source":"cstPortOverview","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Consumption","type":"Tab","destination":"C360-02","auditId":"C360-02-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Top Applications","type":"Tab","destination":"C360-02","auditId":"C360-02-06","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"OM","type":"Tab","destination":"C360-02","auditId":"C360-02-07","source":"cstOrders","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"TT","type":"Tab","destination":"C360-02","auditId":"C360-02-08","source":"cstRequests","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"SR","type":"Tab","destination":"C360-02","auditId":"C360-02-09","source":"cstRequests","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"TTS","type":"Tab","destination":"C360-02","auditId":"C360-02-10","source":"cstHistory","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"BSS Order","type":"Tab","destination":"C360-02","auditId":"C360-02-11","source":"cstHistory","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Check Details","type":"Button","destination":"C360-02","auditId":"C360-02-12","source":"cstUsageDetails","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Order ID","type":"Button","destination":"OM-02","auditId":"C360-02-13","source":"cstHistoryDetails","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Ticket Number","type":"Button","destination":"TTS-02","auditId":"C360-02-14","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"SR ID","type":"Button","destination":"BSS-04","auditId":"C360-02-15","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"CST360","type":"Link","destination":"CST-01","auditId":"C360-02-16","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"BSS","type":"Link","destination":"BSS-01","auditId":"C360-02-17","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"ASSIA","type":"Link","destination":"ASSIA-01","auditId":"C360-02-18","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"HDM","type":"Link","destination":"HDM-01","auditId":"C360-02-19","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"OM Tool","type":"Link","destination":"OM-01","auditId":"C360-02-20","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Service Request","type":"Link","destination":"BSS-02","auditId":"C360-02-21","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Trouble Ticket","type":"Link","destination":"TTS-01","auditId":"C360-02-22","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Billing","type":"Link","destination":"BILL-01","auditId":"C360-02-23","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Loyalty","type":"Tab","destination":"C360-02","auditId":"C360-02-24","source":"fieldProfilePractice","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Recharge","type":"Tab","destination":"C360-02","auditId":"C360-02-25","source":"fieldProfilePractice","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Renewal","type":"Tab","destination":"C360-02","auditId":"C360-02-26","source":"fieldProfilePractice","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"ASSIA Stability","type":"Tab","destination":"C360-02","auditId":"C360-02-27","source":"fieldProfilePractice","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Point History","type":"Button","destination":"C360-02","auditId":"C360-02-28","source":"fieldProfilePractice","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "C360-03",
    system: "Customer 360",
    title: "Create Mock Customer",
    route: "customers",
    source: "cst",
    controls: [
      {"label":"Demo Name","type":"Input","destination":"C360-03","auditId":"C360-03-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Technology","type":"Dropdown","destination":"C360-03","auditId":"C360-03-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Customer Segment","type":"Dropdown","destination":"C360-03","auditId":"C360-03-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Service","type":"Dropdown","destination":"C360-03","auditId":"C360-03-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Create mock customer","type":"Button","destination":"C360-02","auditId":"C360-03-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "CST-01",
    system: "CST360",
    title: "Port Actions",
    route: "cst",
    source: "cst",
    controls: [
      {"label":"Port Actions","type":"Tab","destination":"CST-01","auditId":"CST-01-01","source":"system","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"NST","type":"Tab","destination":"NST-01","auditId":"CST-01-02","source":"nstEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Super Agent","type":"Tab","destination":"CST-03","auditId":"CST-01-03","source":"cstSuperAgent","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Advanced Search","type":"Tab","destination":"CST-04","auditId":"CST-01-04","source":"cstAdvanced","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Logs","type":"Tab","destination":"NST-01","auditId":"CST-01-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Get Online Service","type":"Button","destination":"CST-02","auditId":"CST-01-06","source":"cstPortList","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Get all online values","type":"Button","destination":"CST-02","auditId":"CST-01-07","source":"system","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Get serial on port","type":"Button","destination":"CST-02","auditId":"CST-01-08","source":"system","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Get port Attenuation","type":"Button","destination":"CST-02","auditId":"CST-01-09","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Get port speed","type":"Button","destination":"CST-02","auditId":"CST-01-10","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Get MAC Address","type":"Button","destination":"CST-02","auditId":"CST-01-11","source":"cstPortList","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Get Customer IP","type":"Button","destination":"CST-02","auditId":"CST-01-12","source":"cstPortList","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Get Logs","type":"Button","destination":"CST-02","auditId":"CST-01-13","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Restart ONT","type":"Button","destination":"CST-02","auditId":"CST-01-14","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Restart Port","type":"Button","destination":"CST-02","auditId":"CST-01-15","source":"cstPortList","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Compare ONT Serial","type":"Link","destination":"CST-05","auditId":"CST-01-16","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "CST-02",
    system: "CST360",
    title: "Result",
    route: "cst",
    source: "cst",
    controls: [
      {"label":"Create Service Request","type":"Link","destination":"BSS-02","auditId":"CST-02-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "CST-03",
    system: "CST360",
    title: "Super Agent",
    route: "cst",
    source: "cst",
    controls: [
      {"label":"Get Suspension History","type":"Button","destination":"CST-02","auditId":"CST-03-01","source":"cstSuperAgent","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Consumption Details","type":"Button","destination":"CST-02","auditId":"CST-03-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Check Availability","type":"Button","destination":"CST-02","auditId":"CST-03-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "CST-04",
    system: "CST360",
    title: "Advanced Search",
    route: "cst",
    source: "cst",
    controls: [
      {"label":"Service Number / Account Number / ONT Serial","type":"Input","destination":"CST-04","auditId":"CST-04-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Search by","type":"Dropdown","destination":"CST-04","auditId":"CST-04-02","source":"cstAdvanced","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Search","type":"Button","destination":"CST-02","auditId":"CST-04-03","source":"cstAdvanced","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Check availability","type":"Button","destination":"CST-02","auditId":"CST-04-04","source":"cstAvailability","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "CST-05",
    system: "CST360",
    title: "ONT Serial Comparison",
    route: "serial",
    source: "system",
    controls: [
      {"label":"Get all online values","type":"Button","destination":"CST-05","auditId":"CST-05-01","source":"system","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Get serial on port","type":"Button","destination":"CST-05","auditId":"CST-05-02","source":"system","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Compare ONT Serial","type":"Button","destination":"CST-05","auditId":"CST-05-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Open Trouble Tickets","type":"Link","destination":"TTS-01","auditId":"CST-05-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "NST-01",
    system: "NST",
    title: "NST / Logs",
    route: "cst",
    source: "nstEvidence",
    controls: [
      {"label":"Query AAA Session","type":"Button","destination":"CST-02","auditId":"NST-01-01","source":"nstEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"LDAP Profile","type":"Button","destination":"CST-02","auditId":"NST-01-02","source":"nstEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Session Logs","type":"Button","destination":"CST-02","auditId":"NST-01-03","source":"nstEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "BSS-01",
    system: "BSS",
    title: "BSS Sitemap",
    route: "bss",
    source: "bss",
    controls: [
      {"label":"Search","type":"Button","destination":"BSS-01","auditId":"BSS-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Customer Information","type":"Link","destination":"C360-02","auditId":"BSS-01-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Service Request","type":"Link","destination":"BSS-02","auditId":"BSS-01-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Trouble Ticket","type":"Link","destination":"TTS-01","auditId":"BSS-01-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Billing","type":"Link","destination":"BILL-01","auditId":"BSS-01-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Products & Offers","type":"Link","destination":"REQ-01","auditId":"BSS-01-06","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Integrated Operations (New)","type":"Link","destination":"OM-01","auditId":"BSS-01-07","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "BSS-02",
    system: "BSS",
    title: "Basic Information",
    route: "sr",
    source: "tree",
    controls: [
      {"label":"Line of Business","type":"Dropdown","destination":"BSS-02","auditId":"BSS-02-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Type","type":"Dropdown","destination":"BSS-02","auditId":"BSS-02-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Category","type":"Dropdown","destination":"BSS-02","auditId":"BSS-02-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Sub Type","type":"Dropdown","destination":"BSS-02","auditId":"BSS-02-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Motive","type":"Dropdown","destination":"BSS-02","auditId":"BSS-02-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Continue to Additional Information","type":"Button","destination":"BSS-03","auditId":"BSS-02-06","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "BSS-03",
    system: "BSS",
    title: "Additional Information / SR Register",
    route: "sr",
    source: "tree",
    controls: [
      {"label":"Basic Information","type":"Button","destination":"BSS-02","auditId":"BSS-03-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Service Content","type":"Input","destination":"BSS-03","auditId":"BSS-03-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Save mock SR","type":"Button","destination":"BSS-03","auditId":"BSS-03-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"SR ID","type":"Button","destination":"BSS-04","auditId":"BSS-03-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "BSS-04",
    system: "BSS",
    title: "Service Request Details",
    route: "sr",
    source: "tree",
    controls: [
      {"label":"SR Status","type":"Dropdown","destination":"BSS-04","auditId":"BSS-04-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Update SR","type":"Button","destination":"BSS-03","auditId":"BSS-04-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "TTS-01",
    system: "TTS",
    title: "Trouble Tickets",
    route: "tts",
    source: "tickets",
    controls: [
      {"label":"Quick Search","type":"Tab","destination":"TTS-01","auditId":"TTS-01-01","source":"ttsSearchEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Advanced Search","type":"Tab","destination":"TTS-01","auditId":"TTS-01-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Ticket Status","type":"Dropdown","destination":"TTS-01","auditId":"TTS-01-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Search","type":"Button","destination":"TTS-01","auditId":"TTS-01-04","source":"ttsSearchEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Ticket Number","type":"Button","destination":"TTS-02","auditId":"TTS-01-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"New mock ticket","type":"Button","destination":"TTS-03","auditId":"TTS-01-06","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Search by","type":"Dropdown","destination":"TTS-01","auditId":"TTS-01-07","source":"ttsSearchEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Ticket Title","type":"Button","destination":"TTS-02","auditId":"TTS-01-08","source":"ttsTitleEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "TTS-02",
    system: "TTS",
    title: "Ticket Details",
    route: "tts",
    source: "tickets",
    controls: [
      {"label":"Ticket Status","type":"Dropdown","destination":"TTS-02","auditId":"TTS-02-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Supporter Group","type":"Dropdown","destination":"TTS-02","auditId":"TTS-02-02","source":"ttsAssignEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Add Log Entry","type":"Input","destination":"TTS-02","auditId":"TTS-02-03","source":"ttsUpdateEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Update","type":"Button","destination":"TTS-01","auditId":"TTS-02-04","source":"ttsUpdateEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Item Logs","type":"Disclosure","destination":"TTS-02","auditId":"TTS-02-05","source":"ttsLogEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Reset","type":"Button","destination":"TTS-02","auditId":"TTS-02-06","source":"ttsUpdateEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "TTS-03",
    system: "TTS",
    title: "Create Mock Trouble Ticket",
    route: "tts",
    source: "tickets",
    controls: [
      {"label":"Problem","type":"Dropdown","destination":"TTS-03","auditId":"TTS-03-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Assignment","type":"Dropdown","destination":"TTS-03","auditId":"TTS-03-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Description","type":"Input","destination":"TTS-03","auditId":"TTS-03-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Create mock ticket","type":"Button","destination":"TTS-02","auditId":"TTS-03-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "OM-01",
    system: "OM Tool",
    title: "Order Query",
    route: "om",
    source: "orders",
    controls: [
      {"label":"Order ID / Service Number","type":"Input","destination":"OM-01","auditId":"OM-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Subscriber Type","type":"Dropdown","destination":"OM-01","auditId":"OM-01-02","source":"omSearchEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Search","type":"Button","destination":"OM-01","auditId":"OM-01-03","source":"omSearchEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Order ID","type":"Button","destination":"OM-02","auditId":"OM-01-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"New Subscription","type":"Link","destination":"SUB-01","auditId":"OM-01-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "OM-02",
    system: "OM Tool",
    title: "Order Details",
    route: "om",
    source: "installation",
    controls: [
      {"label":"Current Activity","type":"Dropdown","destination":"OM-02","auditId":"OM-02-01","source":"omActivitiesEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Order Status","type":"Dropdown","destination":"OM-02","auditId":"OM-02-02","source":"omActivitiesEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Error Name","type":"Input","destination":"OM-02","auditId":"OM-02-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Timeout Status","type":"Dropdown","destination":"OM-02","auditId":"OM-02-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Add Comment","type":"Input","destination":"OM-02","auditId":"OM-02-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Update order","type":"Button","destination":"OM-01","auditId":"OM-02-06","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "ASSIA-01",
    system: "ASSIA",
    title: "GPON Diagnostics / DSL Diagnostics",
    route: "assia",
    source: "attenuation",
    controls: [
      {"label":"Run Real Time Diagnostic","type":"Button","destination":"ASSIA-01","auditId":"ASSIA-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Clear View","type":"Button","destination":"ASSIA-01","auditId":"ASSIA-01-02","source":"assiaClearEvidence","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Physical Cases","type":"Link","destination":"PHY-01","auditId":"ASSIA-01-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "HDM-01",
    system: "HDM",
    title: "CPE Information / Supported Actions",
    route: "hdm",
    source: "hdm",
    controls: [
      {"label":"Confirm mock verification","type":"Button","destination":"HDM-01","auditId":"HDM-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Clear Verification","type":"Button","destination":"HDM-01","auditId":"HDM-01-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Reset CPE","type":"Button","destination":"HDM-01","auditId":"HDM-01-03","source":"hdmView","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Get device basic info","type":"Button","destination":"HDM-01","auditId":"HDM-01-04","source":"hdmView","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Get number of connected devices","type":"Button","destination":"HDM-01","auditId":"HDM-01-05","source":"hdmView","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Get WLAN list","type":"Button","destination":"HDM-01","auditId":"HDM-01-06","source":"hdmView","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Action","type":"Dropdown","destination":"HDM-01","auditId":"HDM-01-07","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Apply mock action","type":"Button","destination":"HDM-01","auditId":"HDM-01-08","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "ADF-01",
    system: "ADF",
    title: "ADF Status / Close Codes",
    route: "adf",
    source: "adf",
    controls: [
      {"label":"Code Type","type":"Dropdown","destination":"ADF-01","auditId":"ADF-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Code","type":"Dropdown","destination":"ADF-01","auditId":"ADF-01-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Look up code","type":"Button","destination":"ADF-01","auditId":"ADF-01-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Open Trouble Tickets","type":"Link","destination":"TTS-01","auditId":"ADF-01-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "BILL-01",
    system: "Billing",
    title: "Payment Query / Billing Details",
    route: "billing",
    source: "billing",
    controls: [
      {"label":"Payment Reference","type":"Input","destination":"BILL-01","auditId":"BILL-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Channel","type":"Dropdown","destination":"BILL-01","auditId":"BILL-01-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Search payment","type":"Button","destination":"BILL-01","auditId":"BILL-01-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Record Payment Not Clear","type":"Button","destination":"BSS-04","auditId":"BILL-01-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Extra Quota","type":"Button","destination":"BILL-01","auditId":"BILL-01-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Salfny","type":"Button","destination":"BILL-01","auditId":"BILL-01-06","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Cash Payment","type":"Button","destination":"BILL-01","auditId":"BILL-01-07","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "PHY-01",
    system: "Physical Cases",
    title: "Observed Conditions",
    route: "physical",
    source: "wcap",
    controls: [
      {"label":"LOS","type":"Dropdown","destination":"PHY-01","auditId":"PHY-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"PON","type":"Dropdown","destination":"PHY-01","auditId":"PHY-01-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"CST360 / IR Outage","type":"Dropdown","destination":"PHY-01","auditId":"PHY-01-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Migration order","type":"Dropdown","destination":"PHY-01","auditId":"PHY-01-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Logs after Effective Date","type":"Dropdown","destination":"PHY-01","auditId":"PHY-01-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Last Log","type":"Dropdown","destination":"PHY-01","auditId":"PHY-01-06","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"RX optical power (dBm)","type":"Input","destination":"PHY-01","auditId":"PHY-01-07","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Evaluate physical case","type":"Button","destination":"PHY-02","auditId":"PHY-01-08","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "PHY-02",
    system: "Physical Cases",
    title: "Case Route",
    route: "physical",
    source: "down",
    controls: [
      {"label":"Open Outage Check","type":"Link","destination":"PHY-03","auditId":"PHY-02-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Open CST360","type":"Link","destination":"CST-01","auditId":"PHY-02-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Billing","type":"Link","destination":"BILL-01","auditId":"PHY-02-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Open BSS","type":"Link","destination":"BSS-01","auditId":"PHY-02-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Open ASSIA","type":"Link","destination":"ASSIA-01","auditId":"PHY-02-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Open Trouble Tickets","type":"Link","destination":"TTS-01","auditId":"PHY-02-06","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "PHY-03",
    system: "Physical Cases",
    title: "Outage Check",
    route: "outage",
    source: "outage",
    controls: [
      {"label":"CST360 / IR","type":"Dropdown","destination":"PHY-03","auditId":"PHY-03-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Other line working on same path","type":"Dropdown","destination":"PHY-03","auditId":"PHY-03-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Evaluate Outage","type":"Button","destination":"PHY-03","auditId":"PHY-03-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Create mock IR record","type":"Button","destination":"PHY-03","auditId":"PHY-03-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Open Physical Cases","type":"Link","destination":"PHY-01","auditId":"PHY-03-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "LOG-01",
    system: "Logical Cases",
    title: "Logical Verification",
    route: "logical",
    source: "logical9",
    controls: [
      {"label":"Symptom","type":"Dropdown","destination":"LOG-01","auditId":"LOG-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Service / Pool / Logs verified?","type":"Dropdown","destination":"LOG-01","auditId":"LOG-01-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Ethernet test","type":"Dropdown","destination":"LOG-01","auditId":"LOG-01-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"ASSIA / Clear View","type":"Dropdown","destination":"LOG-01","auditId":"LOG-01-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Last Log","type":"Dropdown","destination":"LOG-01","auditId":"LOG-01-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Evaluate logical case","type":"Button","destination":"LOG-02","auditId":"LOG-01-06","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "LOG-02",
    system: "Logical Cases",
    title: "Case Route",
    route: "logical",
    source: "browsing",
    controls: [
      {"label":"Open CST360","type":"Link","destination":"CST-01","auditId":"LOG-02-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Open HDM","type":"Link","destination":"HDM-01","auditId":"LOG-02-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Open Physical Cases","type":"Link","destination":"PHY-01","auditId":"LOG-02-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Open ASSIA","type":"Link","destination":"ASSIA-01","auditId":"LOG-02-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Open Customer 360","type":"Link","destination":"C360-02","auditId":"LOG-02-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "SUB-01",
    system: "New Subscription",
    title: "Check Availability",
    route: "subscription",
    source: "signup",
    controls: [
      {"label":"Service","type":"Dropdown","destination":"SUB-01","auditId":"SUB-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Access Technology","type":"Dropdown","destination":"SUB-01","auditId":"SUB-01-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Coverage (lab)","type":"Dropdown","destination":"SUB-01","auditId":"SUB-01-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Check Availability","type":"Button","destination":"SUB-02","auditId":"SUB-01-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Order Follow-up","type":"Link","destination":"OM-01","auditId":"SUB-01-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "SUB-02",
    system: "New Subscription",
    title: "New Registration",
    route: "subscription",
    source: "installation",
    controls: [
      {"label":"Order Type","type":"Dropdown","destination":"SUB-02","auditId":"SUB-02-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Rate Plan","type":"Dropdown","destination":"SUB-02","auditId":"SUB-02-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Create mock order","type":"Button","destination":"OM-01","auditId":"SUB-02-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "REQ-01",
    system: "Customer Requests",
    title: "Request Classification",
    route: "requests",
    source: "speed",
    controls: [
      {"label":"Service","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Request Type","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Requested speed","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Due Date","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Port / Card","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Move type","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-06","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Consent / documents","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-07","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Order Activity","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-08","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Purpose","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-09","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Offer type","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-10","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Field","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-11","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Verification","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-12","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Verification","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-13","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Current products","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-14","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Current products","type":"Dropdown","destination":"REQ-01","auditId":"REQ-01-15","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Review request","type":"Button","destination":"REQ-02","auditId":"REQ-01-16","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "REQ-02",
    system: "Customer Requests",
    title: "Request Review",
    route: "requests",
    source: "cancel",
    controls: [
      {"label":"Source Conflicts","type":"Link","destination":"CON-01","auditId":"REQ-02-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Order Query","type":"Link","destination":"OM-01","auditId":"REQ-02-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Customer 360","type":"Link","destination":"C360-02","auditId":"REQ-02-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Create mock SR","type":"Link","destination":"BSS-02","auditId":"REQ-02-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "IPTV-01",
    system: "IPTV",
    title: "IPTV",
    route: "other",
    source: "iptv",
    controls: [
      {"label":"Technology","type":"Dropdown","destination":"IPTV-01","auditId":"IPTV-01-01","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Eligibility speed (Mbps)","type":"Input","destination":"IPTV-01","auditId":"IPTV-01-02","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Number of TVs","type":"Dropdown","destination":"IPTV-01","auditId":"IPTV-01-03","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Check IPTV scenario","type":"Button","destination":"IPTV-01","auditId":"IPTV-01-04","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"ADF Status / Close Codes","type":"Button","destination":"IPTV-01","auditId":"IPTV-01-05","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"ADF Code Lookup","type":"Link","destination":"ADF-01","auditId":"IPTV-01-06","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "CON-01",
    system: "Study",
    title: "Source Conflicts",
    route: "conflicts",
    source: "location",
    controls: [

    ]
  },
  {
    id: "WIKI-38",
    system: "Wiki Guide",
    title: "Landline",
    route: "wiki",
    source: "wikiLandline",
    controls: [
      {"label":"New Registration","type":"Menu option","destination":"SUB-01","auditId":"WIKI-38-01","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Required Papers","type":"Menu option","destination":null,"auditId":"WIKI-38-02","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Subscription methods","type":"Menu option","destination":null,"auditId":"WIKI-38-03","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Check Availability","type":"Menu option","destination":"SUB-01","auditId":"WIKI-38-04","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"FV Form","type":"Menu option","destination":null,"auditId":"WIKI-38-05","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Contracting Notification","type":"Menu option","destination":null,"auditId":"WIKI-38-06","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Change Line Category","type":"Menu option","destination":null,"auditId":"WIKI-38-07","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Change Offering","type":"Menu option","destination":"REQ-01","auditId":"WIKI-38-08","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Modify Mobile Number","type":"Menu option","destination":"REQ-01","auditId":"WIKI-38-09","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Cancellation","type":"Menu option","destination":"REQ-01","auditId":"WIKI-38-10","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Barring","type":"Menu option","destination":null,"auditId":"WIKI-38-11","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Suspension","type":"Menu option","destination":null,"auditId":"WIKI-38-12","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Change Phone Number","type":"Menu option","destination":"REQ-01","auditId":"WIKI-38-13","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Change Location","type":"Menu option","destination":"REQ-01","auditId":"WIKI-38-14","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Change Ownership","type":"Menu option","destination":"REQ-01","auditId":"WIKI-38-15","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Usage Details","type":"Menu option","destination":"C360-02","auditId":"WIKI-38-16","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Payment Methods","type":"Menu option","destination":"BILL-02","auditId":"WIKI-38-17","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Cash Payment Max Limit","type":"Menu option","destination":"BILL-02","auditId":"WIKI-38-18","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Detailed Bills","type":"Menu option","destination":"BILL-02","auditId":"WIKI-38-19","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Billing Adjustment","type":"Menu option","destination":null,"auditId":"WIKI-38-20","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"OSS (One stop shop)","type":"Menu option","destination":null,"auditId":"WIKI-38-21","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"OM System","type":"Menu option","destination":"OM-01","auditId":"WIKI-38-22","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"BSS","type":"Menu option","destination":"BSS-01","auditId":"WIKI-38-23","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"ADF","type":"Menu option","destination":"IPTV-01","auditId":"WIKI-38-24","source":"wikiLandline","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "WIKI-39",
    system: "Wiki Guide",
    title: "Non-Technical",
    route: "wiki",
    source: "wikiSales",
    controls: [
      {"label":"Payment Methods","type":"Menu option","destination":"BILL-02","auditId":"WIKI-39-01","source":"wikiSales","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Payment Follow up","type":"Menu option","destination":"BILL-02","auditId":"WIKI-39-02","source":"wikiSales","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Billing Inquiry","type":"Menu option","destination":"BILL-02","auditId":"WIKI-39-03","source":"wikiSales","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Concession","type":"Menu option","destination":null,"auditId":"WIKI-39-04","source":"wikiSales","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Change speed Request","type":"Menu option","destination":"REQ-01","auditId":"WIKI-39-05","source":"wikiSales","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Cancellation","type":"Menu option","destination":"REQ-01","auditId":"WIKI-39-06","source":"wikiSales","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Change phone number (CRM)","type":"Menu option","destination":"REQ-01","auditId":"WIKI-39-07","source":"wikiSales","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Change Data","type":"Menu option","destination":"REQ-01","auditId":"WIKI-39-08","source":"wikiSales","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Suspension","type":"Menu option","destination":null,"auditId":"WIKI-39-09","source":"wikiSales","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Reactivation","type":"Menu option","destination":null,"auditId":"WIKI-39-10","source":"wikiSales","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "WIKI-40",
    system: "Wiki Guide",
    title: "Technical",
    route: "wiki",
    source: "wikiTech",
    controls: [
      {"label":"Physical Cases","type":"Menu option","destination":"PHY-01","auditId":"WIKI-40-01","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Logical Cases","type":"Menu option","destination":"LOG-01","auditId":"WIKI-40-02","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"System Handling","type":"Menu option","destination":null,"auditId":"WIKI-40-03","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Visits","type":"Menu option","destination":null,"auditId":"WIKI-40-04","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Outages","type":"Menu option","destination":null,"auditId":"WIKI-40-05","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Unsupported Services","type":"Menu option","destination":null,"auditId":"WIKI-40-06","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"General Information","type":"Menu option","destination":null,"auditId":"WIKI-40-07","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"System Process","type":"Menu option","destination":null,"auditId":"WIKI-40-08","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Follow up & Call back Process","type":"Menu option","destination":null,"auditId":"WIKI-40-09","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"General Process","type":"Menu option","destination":null,"auditId":"WIKI-40-10","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Troubleshooting Process","type":"Menu option","destination":"LOG-01","auditId":"WIKI-40-11","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Verification Rules","type":"Menu option","destination":null,"auditId":"WIKI-40-12","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Gaming Process for FL & Digital Teams","type":"Menu option","destination":null,"auditId":"WIKI-40-13","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"WiFi Calling Service","type":"Menu option","destination":null,"auditId":"WIKI-40-14","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"WE Services","type":"Menu option","destination":null,"auditId":"WIKI-40-15","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"VAS","type":"Menu option","destination":null,"auditId":"WIKI-40-16","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Family Service","type":"Menu option","destination":null,"auditId":"WIKI-40-17","source":"wikiTech","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  },
  {
    id: "WIKI-41",
    system: "Wiki Guide",
    title: "FTTH",
    route: "wiki",
    source: "wikiFtth",
    controls: [
      {"label":"Physical Cases","type":"Menu option","destination":"PHY-01","auditId":"WIKI-41-01","source":"wikiFtth","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Logical Cases","type":"Menu option","destination":"LOG-01","auditId":"WIKI-41-02","source":"wikiFtth","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"New Subscription","type":"Menu option","destination":"SUB-01","auditId":"WIKI-41-03","source":"wikiFtth","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"ONT Required Papers","type":"Menu option","destination":null,"auditId":"WIKI-41-04","source":"wikiFtth","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"ONT Delivery","type":"Menu option","destination":null,"auditId":"WIKI-41-05","source":"wikiFtth","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Concession","type":"Menu option","destination":null,"auditId":"WIKI-41-06","source":"wikiFtth","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Change phone number","type":"Menu option","destination":"REQ-01","auditId":"WIKI-41-07","source":"wikiFtth","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Cancellation Request","type":"Menu option","destination":"REQ-01","auditId":"WIKI-41-08","source":"wikiFtth","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Forced Cancellation","type":"Menu option","destination":null,"auditId":"WIKI-41-09","source":"wikiFtth","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"Order Follow-up","type":"Menu option","destination":"OM-01","auditId":"WIKI-41-10","source":"wikiFtth","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]},
      {"label":"WIKI FTTH Simulator","type":"Menu option","destination":null,"auditId":"WIKI-41-11","source":"wikiFtth","originalStatus":"Workbench-only","priority":"N/A","condition":"تسلسل محاكاة","options":[]}
    ]
  }
];
