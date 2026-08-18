# Wireframes & Journey Maps Specification: Darwix OmniAI

**Document Version:** 1.0  
**Author:** UX & Product Design Team, Darwix AI  

---

## 1. End-to-End Customer Omnichannel Journey Map

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Sarah (Customer)
    participant WA as WhatsApp Channel
    participant System as Darwix AI Engine
    participant Web as Web Chat Channel
    actor Agent as Alex (Support Agent)

    Note over Customer, WA: Phase 1: Initial Outreach (WhatsApp)
    Customer->>WA: "My package #ORD-9921 arrived damaged! [Photo attached]"
    WA->>System: Ingest message + image + phone number
    System->>System: 1. Sanitize & resolve identity to CUST-98421<br/>2. Classify intent: DAMAGE_CLAIM<br/>3. Sentiment: Negative (-0.72)
    System->>WA: Automated Response: "Sorry to hear that, Sarah! We've logged photo proof for #ORD-9921. Our team is processing your request."

    Note over Customer, Web: Phase 2: Channel Switching (Web Chat)
    Customer->>Web: Opens Website 2 hours later, clicks Chat Widget
    Web->>System: Detects session & links to CUST-98421
    System->>Web: Renders Unified Timeline: "Welcome back Sarah! Continuing regarding damaged package #ORD-9921..."
    Customer->>Web: "Can I get an exchange instead of a refund?"

    Note over System, Agent: Phase 3: AI Co-Pilot & Agent Handoff
    System->>System: Urgency score triggers threshold (88/100).<br/>Generates Next Best Action: "Approve Replacement Order"
    System->>Agent: Alert: High Urgency VIP Customer (Sarah Jenkins)
    Agent->>System: Views AI Co-Pilot Draft: "Hi Sarah! I've approved a priority replacement for ORD-9921."
    Agent->>System: Clicks [Approve & Send]
    System->>Web: Sends verified response & triggers Shopify shipment API
    System->>WA: Sends WhatsApp notification with new tracking link #ORD-9990
```

---

## 2. Wireframe Specification 1: Unified Conversation Timeline

### Layout Architecture
The Unified Timeline stitches together asynchronous and synchronous interactions across **Voice Calls**, **WhatsApp**, **Email**, **Web Chat**, and **Social Media** into a single master chronological view.

```
+-----------------------------------------------------------------------------------------------+
| UNIFIED CUSTOMER TIMELINE  |  Customer: Sarah Jenkins (VIP Gold)  |  Account ID: CUST-98421     |
+-----------------------------------------------------------------------------------------------+
| Filters: [ All Channels v ]  [ Date Range: Last 30 Days v ]  [ Search Timeline...           ] |
+-----------------------------------------------------------------------------------------------+
|                                                                                               |
|  [ 14:10 PM ]  WHATSAPP  [Icon]  -  Sender: +1 (555) 019-2831                                  |
|  "My package #ORD-9921 arrived damaged! Attached is photo of broken screen."                  |
|  [Image Thumbnail: box_damaged.jpg]                                                           |
|  * AI Sentiment: Frustrated (-0.72)  |  Intent: DAMAGE_CLAIM                                  |
|                                                                                               |
|  -------------------------------------------------------------------------------------------  |
|                                                                                               |
|  [ 15:30 PM ]  EMAIL  [Icon]  -  Sender: sarah.j@gmail.com                                    |
|  Subject: Re: Automatic Claim Acknowledgment                                                  |
|  "Thanks for logging. Will I get a replacement before Friday's trip?"                         |
|  * System Auto-Reply Dispatched  |  Status: In Progress                                       |
|                                                                                               |
|  -------------------------------------------------------------------------------------------  |
|                                                                                               |
|  [ 18:45 PM ]  VOICE CALL  [Icon]  -  Duration: 2m 14s                                          |
|  [ Play Audio Transcript Player ▶ ]                                                           |
|  Transcript Snippet: "...calling to check if someone saw my email about package ORD-9921..."  |
|  * AI Key Summary: Customer concerned about delivery deadline before upcoming travel.         |
|                                                                                               |
|  -------------------------------------------------------------------------------------------  |
|                                                                                               |
|  [ 19:12 PM ]  WEB CHAT  [Icon]  -  CURRENT ACTIVE SESSION                                       |
|  "Hey, I'm on the site now. Can I get an exchange instead of a refund?"                       |
|  * AI Suggested Next Best Action: [ Approve Priority Replacement Order ]                      |
|                                                                                               |
+-----------------------------------------------------------------------------------------------+
```

---

## 3. Wireframe Specification 2: Agent AI Co-Pilot & Workspace

### 3-Pane Layout Architecture

```
+--------------------------+-----------------------------------+--------------------------------+
| PANE 1: Active Queues    | PANE 2: Active Chat & Timeline    | PANE 3: AI Co-Pilot & Context  |
+--------------------------+-----------------------------------+--------------------------------+
| [ Search Tickets...    ] | Customer: Sarah Jenkins           | 🤖 DARWIX AI CO-PILOT          |
|                          | Channel: WebChat (Active)         |                                |
| 🔴 HIGH URGENCY          |                                   | 📊 Customer Sentiment:         |
| • Sarah Jenkins  (88)    | Customer:                         | [ 🔴 Frustrated - Score: -0.65 ]|
|   Damaged Package #ORD   | "Can I get an exchange instead of |                                |
|   Urgency: 88/100        | a refund?"                        | 🎯 Predicted Intent:           |
|                          |                                   |  Exchange Request (98.4%)      |
| 🟡 MEDIUM URGENCY        | --------------------------------- |                                |
| • John Doe       (62)    | Darwix AI Draft Response:         | ⚡ Next Best Action (NBA):      |
|   Order Status Inquiry   | "Hi Sarah! As a VIP Gold customer,| [ ⚡ Approve Replacement ]      |
|                          | I've processed a priority zero-   | [ 💳 Issue $20 Store Voucher ] |
| 🟢 LOW URGENCY           | cost replacement for #ORD-9921.   |                                |
| • Emily Chen     (24)    | It will arrive by Thursday!"      | 📚 Knowledge Source Used:      |
|   Return Policy Qs       |                                   |  - Policy REF-204 (VIP Instant)|
|                          | [ Edit Draft ] [ Approve & Send ] |  - Shopify Inventory (In-Stock)|
+--------------------------+-----------------------------------+--------------------------------+
```

---

## 4. Wireframe Specification 3: Dynamic Escalation & Routing UX

### Escalation Flow Architecture
When an incoming inquiry exceeds threshold values for sentiment negativity or complexity, the system performs an **Automated Context Handoff**:

```
+-----------------------------------------------------------------------------------------------+
| DYNAMIC ESCALATION & ROUTING PANEL                                                            |
+-----------------------------------------------------------------------------------------------+
|                                                                                               |
|  [!] URGENCY THRESHOLD BREACHED                                                               |
|  Customer: Sarah Jenkins  |  Urgency Rating: 88/100 (HIGH)  |  SLA Remaining: 11 mins       |
|                                                                                               |
|  Reason for Escalation:                                                                       |
|  - Sentiment score plummeted from -0.2 to -0.65 across 3 touchpoints within 4 hours.          |
|  - Cross-channel velocity: 3 interactions (WhatsApp -> Voice -> Web Chat).                     |
|                                                                                               |
|  Automated Action Taken:                                                                      |
|  1. Ticket escalated from Tier-1 Queue to VIP Escalation Team.                                |
|  2. Assigned to Senior Agent: Alex Rivera (Expertise: E-commerce Logistics).                  |
|  3. Synthesized AI Handoff Brief created & pinned to agent view:                              |
|                                                                                               |
|     ┌───────────────────────────────────────────────────────────────────────────────────┐     |
|     │ AI HANDOFF BRIEF (Generated in 1.2s):                                             │     |
|     │ "Customer Sarah Jenkins received damaged order #ORD-9921. Photo verified.         │     |
|     │ High urgency due to travel deadline on Friday. Requesting immediate replacement.  │     |
|     │ Recommended Resolution: Approve free expedited shipping replacement."            │     |
|     └───────────────────────────────────────────────────────────────────────────────────┘     |
|                                                                                               |
|  Agent Controls:                                                                              |
|  [ Accept Handoff & Auto-Send AI Draft ]  [ Transfer to Phone Call ]  [ Modify Resolution ]   |
|                                                                                               |
+-----------------------------------------------------------------------------------------------+
```
