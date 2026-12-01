export const LEGAL_COMPANY = {
  name: 'Creditfly Technologies Private Limited',
  brand: 'Creditfly',
  cin: 'U72900KA2021PTC148902',
  gstin: '29AAACC1209M1Z5',
  tan: 'BLRC12094D',
  registeredAddress: 'Level 8, Tower B, Embassy TechVillage, Outer Ring Road, Devarabeesanahalli, Bengaluru, Karnataka 560103, India',
  supportEmail: 'support@creditfly.in',
  legalEmail: 'legal@creditfly.in',
  privacyEmail: 'privacy@creditfly.in',
  grievanceOfficer: {
    name: 'Suresh Narayanan',
    designation: 'Head of Legal & Compliance / Nodal Grievance Officer',
    email: 'grievance@creditfly.in',
    phone: '+91 (080) 4129-8800',
    address: 'Creditfly Technologies Pvt. Ltd., Level 8, Tower B, Embassy TechVillage, Bengaluru 560103, India',
    workingHours: 'Monday to Friday, 09:30 AM to 06:00 PM IST',
  },
  lastUpdated: 'November 15, 2026',
  effectiveDate: 'April 1, 2026',
};

export const PRIVACY_SECTIONS = [
  {
    id: 'intro',
    title: '1. Introduction & Scope',
    content: `Creditfly Technologies Private Limited ("Creditfly", "Company", "we", "our", or "us") operates the financial technology platform accessible via our web and mobile applications across our three primary business divisions: Creditfly Loans, Creditfly Payments, and Creditfly Payroll.

This Privacy Policy explains how we collect, process, store, disclose, transfer, and protect your personal and non-personal data when you visit our website, apply for loan facilitation services, integrate our payment gateway solutions, or utilize our payroll and Human Resource Management System (HRMS).

We are committed to protecting your privacy in full compliance with the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 (SPDI Rules), the Digital Personal Data Protection Act, 2023 (DPDPA), and relevant Reserve Bank of India (RBI) master directions.`
  },
  {
    id: 'data-collection',
    title: '2. Information We Collect',
    content: `Depending on the service division you interact with, we collect the following categories of data:

a) Personal Identity & Contact Data: Full name, date of birth, gender, marital status, photograph, postal address, email address, mobile phone number, emergency contact details, and parent/spouse names.
b) KYC & Government Identifiers: Permanent Account Number (PAN), Aadhaar number (collected only via voluntary masked e-KYC or offline XML with explicit consent), Passport, Voter ID, or Driving License.
c) Financial & Banking Information: Bank account numbers, IFSC codes, bank account statements, salary slips, Form 16, income tax returns, credit reports (accessed with your express one-time consent via authorized Credit Information Companies such as CIBIL, Experian, or CRIF High Mark).
d) Business & Corporate Data: Company name, Certificate of Incorporation, Memorandum and Articles of Association (MOA/AOA), GSTIN, TAN, annual turnover, director/shareholder KYC for merchant payment gateway onboarding.
e) Payroll & Employment Data: Employee IDs, attendance logs, biometric punch timestamps, shift records, leave applications, expense claims, reimbursement receipts, EPF UAN, ESIC IP numbers, and salary structures uploaded by employers.
f) Device, Technical & Usage Data: IP addresses, browser type, operating system version, mobile device identifiers, session cookies, geolocation data (only where explicit browser permission is granted for geo-tagged attendance or fraud prevention).`
  },
  {
    id: 'data-usage',
    title: '3. Purpose & Legal Basis of Processing',
    content: `We collect and process your information exclusively for lawful purposes:
- Underwriting & Loan Facilitation: Facilitating digital loan applications with regulated lending partners (Banks & NBFCs), verifying eligibility, assessing creditworthiness, and tracking repayment schedules.
- Payment Processing & Settlement: Processing payment gateway transactions (UPI, credit/debit cards, net banking, wallets, QR), executing merchant settlements, handling chargebacks, and detecting fraudulent transactions.
- Automated Payroll & HRMS: Calculating salary disbursements, computing statutory deductions (PF, ESI, Professional Tax, TDS), generating monthly payslips, and tracking leave balances.
- Statutory & Regulatory Compliance: Complying with RBI regulations, Income Tax Act provisions (Section 192, Form 24Q, Form 16), Prevention of Money Laundering Act (PMLA), and Know Your Customer (KYC) directives.
- System Security & Auditability: Preventing fraud, maintaining immutable audit logs, securing user accounts with multi-factor authentication, and providing customer support.`
  },
  {
    id: 'data-sharing',
    title: '4. Information Sharing & Third-Party Disclosures',
    content: `Creditfly does not sell, trade, or rent your personal data to any marketing third parties. We share information only under strict confidentiality and purpose-limited conditions:

1. Regulated Lending Partners: When you apply for a loan, your application and financial dossier are submitted to our RBI-regulated partner Banks and NBFCs for credit underwriting.
2. Payment Networks & Banking Acquirers: For payment gateway processing, transaction details are routed through NPCI (for UPI), card networks (Visa, Mastercard, RuPay), and scheduled commercial partner banks.
3. Government & Statutory Authorities: As mandated by Indian law, payroll deductions and tax information are reported to the EPFO (Employees' Provident Fund Organisation), ESIC, State Professional Tax authorities, and the Income Tax Department (TRACES).
4. Credit Information Companies (CICs): Credit bureau inquiries are made exclusively upon your explicit authorization to fetch credit reports.
5. Cloud Infrastructure & Security Providers: Encrypted data is hosted in ISO 27001 and SOC2 compliant data centers located within the territorial borders of India.`
  },
  {
    id: 'data-security',
    title: '5. Data Security & Storage Standards',
    content: `We implement enterprise-grade technical and organizational safeguards:
- Encryption: All data in transit is protected using Transport Layer Security (TLS 1.3). Sensitive data at rest (including passwords and bank accounts) is encrypted using AES-256 bit encryption with hardware security module (HSM) key management.
- Data Localization: In adherence to RBI circulars on storage of payment system data, all transaction and customer payment data is stored exclusively on secure servers located within India.
- Role-Based Access Control (RBAC): Strict least-privilege principles ensure that employees only have access to information essential for their duties.
- Vulnerability Assessments: Periodic third-party CERT-In empaneled penetration testing and annual vulnerability scans are conducted.`
  },
  {
    id: 'user-rights',
    title: '6. User Rights & Data Protection Rights',
    content: `Under the Digital Personal Data Protection Act, 2023, you hold the following statutory rights:
- Right to Access & Summary: Request a copy of the personal data we hold about you and the processing activities undertaken.
- Right to Correction & Erasure: Request correction of inaccurate information or deletion of data no longer required for regulatory purposes.
- Right to Grievance Redressal: Lodge a grievance regarding data handling with our Data Protection Officer.
- Right to Nominate: Nominate any individual to exercise your rights in the event of death or incapacity.

To exercise your rights, email privacy@creditfly.in with your registered email and identity proof.`
  },
  {
    id: 'retention',
    title: '7. Data Retention Policy',
    content: `We retain personal and financial records only for as long as necessary to fulfill the purpose for which it was collected or to comply with statutory legal requirements:
- Loan facilitation records and KYC dossiers are retained for 8 years from the date of closure of the loan account, in accordance with PMLA regulations.
- Payment gateway transaction logs and chargeback records are stored for 10 years as required by banking and auditing standards.
- Employee payroll and statutory tax records (EPF, ESI, TDS) are maintained for 7 years under Income Tax and labor statutes.`
  },
  {
    id: 'cookies',
    title: '8. Cookies & Tracking Technologies',
    content: `Our website utilizes essential session cookies and performance telemetry to maintain secure login sessions, remember theme preferences (light/dark mode), and prevent cross-site request forgery (CSRF). We do not deploy third-party advertising trackers that profile your activity across unrelated websites.`
  },
  {
    id: 'grievance',
    title: '9. Grievance Redressal & Contact Officer',
    content: `In accordance with the Information Technology Act, 2000 and DPDPA, 2023, the details of our designated Grievance Officer are:
- Name: Suresh Narayanan
- Title: Head of Legal & Compliance / Nodal Grievance Officer
- Entity: Creditfly Technologies Private Limited
- Office Address: Level 8, Tower B, Embassy TechVillage, Outer Ring Road, Devarabeesanahalli, Bengaluru, Karnataka 560103, India
- Email: grievance@creditfly.in | Direct: legal@creditfly.in
- Phone: +91 (080) 4129-8800 (Mon–Fri, 9:30 AM to 6:00 PM IST)

Any grievance submitted will be acknowledged within 24 hours and addressed within 15 working days.`
  }
];

export const TERMS_SECTIONS = [
  {
    id: 'agreement',
    title: '1. Acceptance of Terms',
    content: `By accessing or using the Creditfly platform, website, mobile application, developer APIs, or any associated services across Creditfly Loans, Creditfly Payments, and Creditfly Payroll, you ("User", "You", "Customer", "Merchant", or "Employer") agree to be bound by these Terms and Conditions ("Terms"). If you do not agree to these Terms, you must discontinue access to our services immediately.

These Terms constitute an electronic legal contract formed under the Information Technology Act, 2000 and rules made thereunder.`
  },
  {
    id: 'eligibility',
    title: '2. User Eligibility & Account Registration',
    content: `To register an account or access any service on Creditfly:
- Individual Users must be at least 18 years of age, legally capable of entering into binding contracts, and citizens or tax residents of India.
- Commercial Entities (businesses, startups, sole proprietorships, partnerships, or corporate bodies) must be legally incorporated and validly existing in India.
- You agree to provide true, current, and complete information during registration and keep your account credentials strictly confidential. You are solely responsible for all activities occurring under your credentials.`
  },
  {
    id: 'division-loans',
    title: '3. Digital Lending Division Terms (Creditfly Loans)',
    content: `Creditfly operates as a digital lending technology service provider (LSP) and loan facilitation platform. We do not act as a bank, Non-Banking Financial Company (NBFC), or primary lender.

a) Facilitator Role: Creditfly provides technology interfaces that enable borrowers to submit digital loan applications to our empanelled RBI-regulated Banks and NBFC partners.
b) No Guaranteed Approval: Loan sanction, interest rates, tenure, processing fees, and collateral requirements are decided solely by the respective partner lender based on their internal credit policies and risk assessment. Submission of an application does not guarantee loan approval.
c) Credit Information Pull: By submitting a loan application or eligibility inquiry, you explicitly consent to Creditfly and our lending partners retrieving your credit history and score from authorized Credit Information Companies (such as TransUnion CIBIL, Experian, or Equifax).
d) Repayments & Default: All repayments, EMIs, and dues must be paid on or before the due date as specified in your loan agreement. Default in repayment will impact your credit score and attract penal charges from the lender.`
  },
  {
    id: 'division-payments',
    title: '4. Payment Gateway Division Terms (Creditfly Payments)',
    content: `Creditfly Payments offers payment acceptance, payment links, and hosted checkout tools for online and in-store merchants.

a) Authorized Payment Aggregation: Payment processing, collection, and settlement services are executed in partnership with authorized payment aggregators and scheduled commercial banks in accordance with the RBI Guidelines on Regulation of Payment Aggregators and Payment Gateways.
b) Prohibited Businesses: Merchants agree not to use Creditfly Payments for any prohibited goods or services, including illegal gambling, narcotics, counterfeit currency, unauthorized multi-level marketing, firearms, or adult content.
c) Settlements: Validated merchant collections are settled into the merchant's verified bank account on a net settlement basis (T+1 or T+2 working days) subject to fraud monitoring and agreed rolling reserves.
d) Chargebacks & Disputes: The merchant is solely liable for chargebacks, customer disputes, refunds, and fraudulent transactions processed through their merchant account. Creditfly reserves the right to debit the merchant's settlement balance for any validated chargebacks.`
  },
  {
    id: 'division-payroll',
    title: '5. Payroll & HRMS Division Terms (Creditfly Payroll)',
    content: `Creditfly Payroll provides workforce management, salary processing calculation, attendance tracking, and statutory compliance software for businesses.

a) Employer Responsibility: The employer is solely responsible for verifying the accuracy of employee basic details, working hours, unpaid leaves, gross salary structures, and authorized bank accounts.
b) Indicative Calculations: While our algorithms follow Indian payroll statutes (EPF, ESI, Professional Tax, and Income Tax Section 192), legal compliance responsibility rests with the employer. We recommend consultation with certified chartered accountants or legal advisors before filing statutory returns.
c) Banking Clearing: In this demonstration platform, payroll workflows generate bank clearing manifests and digital batch files. Actual salary disbursement requires authorized corporate banking connectivity with an authorized commercial bank.`
  },
  {
    id: 'intellectual-property',
    title: '6. Intellectual Property Rights',
    content: `All content, software, algorithms, user interfaces, branding, logos, trademarks, and documentation on the Creditfly platform are the exclusive intellectual property of Creditfly Technologies Private Limited or its licensors. You are granted a limited, revocable, non-exclusive, non-transferable license to access our services for intended personal or internal business purposes.`
  },
  {
    id: 'limitation-liability',
    title: '7. Limitation of Liability & Disclaimers',
    content: `To the maximum extent permitted by applicable Indian law:
- Creditfly provides all services on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind, whether express, implied, or statutory.
- In no event shall Creditfly, its directors, employees, or partners be liable for any indirect, punitive, incidental, special, consequential, or exemplary damages, including loss of profits, data, goodwill, or business interruption.
- Our total aggregate liability for any claims arising out of or relating to these Terms shall not exceed the total fees paid by you to Creditfly for the specific service during the three (3) months preceding the event giving rise to liability.`
  },
  {
    id: 'termination',
    title: '8. Termination & Account Suspension',
    content: `Creditfly may suspend or terminate your account or access to any division immediately, without prior notice, if:
- You violate any provision of these Terms or applicable laws;
- We detect suspicious, fraudulent, or high-risk transaction activity;
- Directed to do so by any law enforcement authority, the RBI, or a court of competent jurisdiction.
Upon termination, all outstanding merchant or loan liabilities shall remain payable immediately.`
  },
  {
    id: 'governing-law',
    title: '9. Governing Law & Dispute Resolution',
    content: `These Terms shall be governed by, construed, and enforced in accordance with the laws of India. Any dispute, claim, or controversy arising out of or relating to these Terms shall be subject to the exclusive jurisdiction of the competent courts situated in Bengaluru, Karnataka, India.`
  }
];

export const DISCLAIMER_SECTIONS = [
  {
    id: 'platform-nature',
    title: 'Technology Platform & Financial Service Facilitator',
    content: `Creditfly Technologies Private Limited is a financial technology software provider. Creditfly is NOT a bank, a deposit-taking entity, or a Non-Banking Financial Company (NBFC) registered under Section 45-IA of the Reserve Bank of India Act, 1934. All lending and payment acceptance products are offered in strict collaboration with licensed financial institutions.`
  },
  {
    id: 'lending-disclaimer',
    title: 'Digital Lending Services Disclaimer',
    content: `Creditfly Loans functions strictly as a Digital Lending Platform and Lending Service Provider (LSP). Loan products, credit lines, interest rates, tenure, and credit approvals are determined exclusively by our empaneled partner Banks and NBFCs in accordance with their respective underwriting policies. Creditfly does not guarantee loan approval, disbursal timelines, or specific interest rates. All financial products involve financial risk; borrowers should review official sanction letters and terms before accepting loan offers.`
  },
  {
    id: 'payment-disclaimer',
    title: 'Payment Gateway & Aggregation Disclaimer',
    content: `Payment aggregation, routing, and merchant settlement services are powered through authorized payment system operators and scheduled commercial banking partners compliant with RBI Master Directions on Payment Aggregators. Cross-border payments and international cards are supported strictly through licensed foreign exchange banking partners.`
  },
  {
    id: 'payroll-disclaimer',
    title: 'Payroll, Tax & Legal Compliance Disclaimer',
    content: `Creditfly Payroll provides software calculations for salary structures, EPF contributions, ESIC deductions, Professional Tax, and Income Tax TDS. While these formulas reflect standard provisions of Indian taxation laws (including Section 115BAC New Tax Regime), they do not constitute professional tax, accounting, or legal advice. Employers are solely responsible for ensuring the accuracy and statutory timeliness of their employee compensation and tax filings.`
  },
  {
    id: 'demo-disclaimer',
    title: 'Interactive Demonstration Disclaimer',
    content: `This build of Creditfly includes interactive demonstration workflows, sample employee rosters, simulated credit checks, and demo payment transactions. Unless connected to authenticated production banking APIs and partner merchant credentials, figures, transactions, and status changes shown in this environment represent simulated software demonstrations.`
  }
];

export const REFUND_SECTIONS = [
  {
    id: 'overview',
    title: '1. Overview of Refund Policy',
    content: `Creditfly Technologies Private Limited is committed to transparent, fair, and prompt resolution of refunds and payment disputes across all our service offerings. This Refund and Cancellation Policy governs customer returns, chargebacks, and subscription cancellations across our Loans, Payments, and Payroll platforms.`
  },
  {
    id: 'payment-refunds',
    title: '2. Payment Gateway Transaction Refunds',
    content: `a) Merchant Customer Refunds: If you purchased goods or services from a merchant utilizing Creditfly Payments, refunds must be initiated directly by the merchant through their Creditfly merchant dashboard. Once initiated, refunds are processed back to the original source payment method (UPI, debit/credit card, or net banking) within 3 to 7 working days.
b) Duplicate Charges & Technical Failures: If an amount was debited from your bank account or card but the merchant order was not confirmed (failed transaction), the funds are automatically reversed by the payment network within 3 to 5 banking business days in accordance with RBI harmonized turnaround time (TAT) guidelines.
c) Convenience Fees & Gateway Charges: Unless mandated by regulatory directive or technical platform failure on our part, third-party payment gateway transaction processing charges are non-refundable.`
  },
  {
    id: 'saas-refunds',
    title: '3. SaaS Software Subscriptions (Payroll & HRMS)',
    content: `a) Annual & Monthly Plans: Businesses subscribing to Creditfly Payroll SaaS tiers (Growth or Enterprise) may request a full refund within fourteen (14) days of initial plan purchase if our software does not meet your business requirements.
b) Renewal Cancellations: You may cancel auto-renewals of monthly or annual software subscriptions at any time through your Admin Dashboard under Settings. Cancellation takes effect at the end of the current billing cycle with no additional charges.
c) Mid-Cycle Proration: We do not offer prorated partial refunds for cancellations requested after the initial 14-day evaluation period.`
  },
  {
    id: 'loan-fees',
    title: '4. Loan Processing Fees',
    content: `Loan processing fees, documentation charges, and credit bureau verification fees collected by lending partners are strictly non-refundable once underwriting or documentation verification has commenced, irrespective of whether the loan application is ultimately approved, rejected, or withdrawn by the borrower.`
  }
];

export const GRIEVANCE_SECTIONS = [
  {
    id: 'framework',
    title: '3-Tier Customer Grievance Redressal Framework',
    content: `At Creditfly, customer trust and prompt dispute resolution are paramount. We have established a structured 3-tier escalation mechanism for all users, borrowers, merchants, and enterprise payroll clients.`
  },
  {
    id: 'tier-1',
    title: 'Tier 1: Frontline Customer Support',
    content: `For any queries, transaction inquiries, or operational difficulties, contact our frontline customer support desk:
- Support Portal: Use the "Contact Us" dialog available across all pages of our platform.
- Email: support@creditfly.in
- Response Time: Acknowledgement within 24 hours; initial resolution target within 48 to 72 business hours.`
  },
  {
    id: 'tier-2',
    title: 'Tier 2: Escalation to Nodal Grievance Officer',
    content: `If your query is not satisfactorily resolved at Tier 1 within 7 business days, you may escalate the matter directly to our designated Nodal Grievance Officer:
- Officer Name: Suresh Narayanan
- Designation: Head of Legal & Compliance / Nodal Grievance Officer
- Address: Creditfly Technologies Private Limited, Level 8, Tower B, Embassy TechVillage, Outer Ring Road, Devarabeesanahalli, Bengaluru, Karnataka 560103, India
- Email: grievance@creditfly.in
- Contact Number: +91 (080) 4129-8800
- Resolution Target: Final redressal and written communication within 15 working days.`
  },
  {
    id: 'tier-3',
    title: 'Tier 3: Regulatory Escalation (RBI Ombudsman)',
    content: `If your grievance relating to lending facilitation or regulated payment systems remains unresolved for more than 30 calendar days after submission to our Grievance Officer, or if you are dissatisfied with the resolution, you have the right to approach the Reserve Bank of India Integrated Ombudsman:
- RBI CMS Portal: https://cms.rbi.org.in
- Toll-free Helpline: 14448 (Centralized Receipt and Processing Centre, RBI)`
  }
];
