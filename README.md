# Motor Insurance API — NestJS

Multi-insurer Motor Private Car Insurance backend integrating:
- **ICICI Lombard**
- **Reliance General Insurance**
- **SBI General Insurance**
- **New India Assurance**
- **Shriram General Insurance**

## Insurance Flow
Quotation → CKYC → Proposal → Payment → Policy Download

## Quick Start

```bash
npm install
cp .env .env.local   # fill in real API keys
npm run start:dev
```

API runs at: `http://localhost:5000`

---

## API Endpoints

### Quotation
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/common/vahan/createnew` | Get quotes from all 5 insurers |
| GET  | `/api/common/vahan/quotes/:uniqNumber` | Get saved quotes |

**POST** `/api/common/vahan/createnew?businessType=New%20Business&uniqNumber=<id>`

```json
{
  "fullName": "Lokesh",
  "mobileNumber": "7308524582",
  "productType": "PrivateCar",
  "manufactureDate": "05/2026",
  "registrationDate": "11/05/2026",
  "vizRtoCode": "MH01",
  "vizVariantId": "SM00010123",
  "PAOwnerCoverApplicable": true,
  "role": "AGENT",
  "businessType": "New Business",
  "customerType": "individual"
}
```

**Response:**
```json
[
  { "company": "ICICI", "status": true, "premium": 14500, "quoteId": "IC123456", "message": "Success" },
  { "company": "RELIANCE", "status": false, "premium": 0, "quoteId": null, "message": "API Timeout" },
  { "company": "SBI", "status": true, "premium": 13800, "quoteId": "SB45678", "message": "Success" }
]
```

---

### CKYC
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/commonapi/kyc?ckyc=true&role=ICICI` | CKYC verification |
| POST | `/api/commonapi/kyc?ovd=true&role=SBI` | OVD verification (SBI only) |

**Supported roles:** `ICICI`, `RELIANCE`, `SBI`, `SHRIRAM`, `NEWINDIA`

**CKYC Request (form data):**
```
customerType: individual
dob: 7/12/2000
panNo: GMMPD1775H
fullName: Lokesh B
gender: MALE
mobileNo: 7305924209
idType: PAN
idNum: GMMPD1775H
firstName: Lokesh
lastName: B
quotationNumber: PCPK6093800814
email: user@example.com
```

**SBI Special:** Automatically falls back to OVD if CKYC fails.

**OVD Request (SBI):**
```
ovd[documentType]: AADHAAR
ovd[documentName]: AADHAAR
ovd[AADHAAR]: 904521454444
quotationNumber: <uuid>
customerType: individual
fullName: Lokesh
gender: MALE
email: user@example.com
mobileNo: 9047852147
DateOfBirth: 17-10-2002
```

---

### Masters
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/masters/salutation` | Salutation titles |
| GET | `/api/masters/id-types` | ID document types |
| GET | `/api/masters/gender` | Gender options |
| GET | `/api/masters/customer-types` | Customer types |
| GET | `/api/masters/business-types` | Business types |
| GET | `/api/masters/product-types` | Product types |

---

## Project Structure

```
src/
├── common/
│   ├── filters/          # HttpExceptionFilter, InsurerExceptionFilter
│   ├── interceptors/     # Logging, Transform, Timeout
│   ├── constants/        # Enums: InsurerRole, BusinessType, IdType, etc.
│   └── interfaces/       # CommonQuoteResponse, CommonCkycResponse
│
├── modules/
│   ├── quotation/        # Common quotation controller + service
│   ├── ckyc/             # Common CKYC controller + service (with OVD)
│   ├── masters/          # Common master data endpoints
│   └── insurers/
│       ├── icici/        # ICICI quotation + ckyc services
│       ├── reliance/     # Reliance quotation + ckyc services
│       ├── sbi/          # SBI quotation + ckyc (with OVD fallback)
│       ├── newindia/     # New India quotation + ckyc services
│       └── shriram/      # Shriram quotation + ckyc services
│
└── shared/
    ├── http/             # SharedHttpService wrapper
    └── utils/            # Validators, PayloadBuilder
```

## Adding Real Insurer APIs

Each insurer service has a commented-out real API call block. To activate:

1. Add real base URL and API key to `.env`
2. Uncomment the `firstValueFrom(this.httpService.post(...))` call
3. Map the real response fields to `CommonQuoteResponse` / `CommonCkycResponse`

## Architecture

All insurer integrations are hidden behind common APIs. The frontend always receives a standardized response regardless of insurer-specific differences.

- **Quotation**: Calls all 5 insurers in parallel (`Promise.allSettled`) — failures are caught individually
- **CKYC**: Routes to the correct insurer service based on `role` query param
- **SBI OVD**: Automatically triggered as fallback when SBI CKYC fails
