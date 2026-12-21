<p align="center">
  <img
    src="https://raw.githubusercontent.com/KasraSorouri/Q-Insight-assets/master/Banners/Q-Insight-Banner.png"
    alt="Q-Insight - Manufacturing Quality Management"
    width="100%"
  />
</p>

# Q-Insight

### Manufacturing Quality Management & Defect Cost Intelligence

**One platform for capturing, investigating, managing, and analysing non-conformities across the entire product lifecycle.**

**Q-Insight** is a manufacturing quality management and defect tracking platform developed by [CasraSoft](https://casrasoft.com). 
It centralises non-conformity (NOK) management across the entire product lifecycle, connecting quality information from production lines, inspection checkpoints, testing equipment, laboratories, service centres, and after-sales operations.

Beyond defect registration, Q-Insight connects root cause investigation, rework management, component inspection, supplier claims, and defect cost analysis in one traceable workflow.

By bringing quality data from different environments together, Q-Insight helps manufacturers identify recurring problems, improve corrective actions, strengthen product traceability, and understand the true cost of poor quality.

>**A connected approach to manufacturing quality and continuous improvement.**
---

## Table of Contents

- Why Q-Insight?

- Key Features

- Target Industries

- How It Works

- Application Modules

- System Architecture

- Technology Stack

- Repository Structure

- Getting Started

- Available Scripts

- API Overview

- Deployment


- Contact

## Why Q-Insight?

### The Challenge

Manufacturing quality information is often distributed across paper records, spreadsheets, isolated software applications, and disconnected production systems. That leads to:

- Long investigation cycles and unclear root causes
- Inconsistent rework instructions and missing operator confirmations
- Poor visibility of parts disposition and supplier claims
- Hidden labour, scrap, and claim costs


### The Q-Insight Approach

**Q-Insight** connects activities in one operational workflow.    
Instead of treating each quality issue as an isolated record, the platform follows the defect through investigation, corrective action, rework, parts inspection, and financial evaluation.   
Q-Insight is the operational source of truth for NOK data so teams can trace how a defect moved through production (or into the field) and act on it.

---

## Platform Capabilities

| Area | Capability |
| --- | --- |
| **Capture anywhere** | Record NOKs from production lines, QC checkpoints, laboratories, service centres, and after-sales operations. Every defect is searchable and traceable. |
| **Investigation workspace** | Link defects to stations, machines, operators, materials, batches, RCA codes, and evidence (including images). |
| **Rework orchestration** | Apply predefined rework procedures or author new ones; record dismantled part condition and reusability. |
| **Parts lifecycle & claims** | Rework operators mark parts OK, scrapped, or sent to IQC. IQC records final disposition (OK, scrapped, or claimed) and claim amounts. |
| **Real-time cost engine** | Automatic labour, material waste, and total defect cost; drill-down by defect, product family, line, or supplier. |
| **Dashboard** | Consolidated NOK analytics: detections, analysed defects, and top-N trends. |
| **Master data** | Products, product groups, materials, recipes/BOMs, rework procedures, stations, machines, shifts, NOK/RCA/class codes. |
| **Access control** | Users, roles, and rights with JWT authentication. |

---
The result is improved traceability, better visibility of quality performance, and a clearer understanding of the operational and financial impact of non-conformities.


## Key Features

### 1. Centralised, Multi-Source NOK Management

Capture and manage non-conformities from virtually any point in the product lifecycle, both inside and outside the manufacturing environment.

Detection sources include:

- **Production Lines:** Defects identified during manufacturing and assembly.

- **Quality Control Checkpoints:** Issues detected during incoming, in-process, and final inspections.

- **Testing Equipment:** Failures identified through functional testing, measurement devices, and automated test systems.

- **Laboratories:** Defects and non-conformities identified through laboratory testing and analysis.

- **Service Centres:** Product issues discovered during maintenance, troubleshooting, and repair.

- **After-Sales Operations:**  Customer-reported problems, warranty cases, and field failures.

Every NOK record is captured in a centralised quality database, regardless of its detection source, providing a consistent investigation and traceability process.
![Q-Insight - Register New NOK](https://raw.githubusercontent.com/KasraSorouri/Q-Insight-assets/master/Screenshots/RegisterNOK2.png)


### 2. Root Cause Investigation

A dedicated investigation workspace helps quality teams analyse defects and document their findings.

- Associate defects with relevant production and product information.

- Record root cause analysis results.

- Classify defects using predefined RCA and quality codes.

- Attach supporting evidence, including images.

- Maintain an auditable investigation history.

![Q-Insight - NOK Analysis](https://raw.githubusercontent.com/KasraSorouri/Q-Insight-assets/master/Screenshots/AnalyseNOK.png)

### 3. Rework Orchestration

Manage rework activities using standardised procedures and structured execution records.

- Select predefined rework procedures or create new ones.

- Define required operations, materials, and execution parameters.

- Record dismantled components and their condition.

- Track component reusability and replacement.

- Maintain visibility of rework execution.
![Q-Insight - Rework Instructions](https://raw.githubusercontent.com/KasraSorouri/Q-Insight-assets/master/Screenshots/ReworkInstruction.png)


### 4. Parts Lifecycle & Incoming Quality Control (IQC)

Track the lifecycle of components removed during rework.

Rework operators can classify dismantled components as:

- **OK:** Component is considered reusable.

- **Scrapped:**  Component is not suitable for reuse.

- **IQC:** Component requires further inspection.

The IQC module provides a dedicated inspection workflow to determine the final disposition of submitted components, including acceptance, scrapping, or supplier claim processing.

### 5. Supplier Claim Management

Connect supplier-related quality issues with the original defect and component records.

- Register and track supplier claims.

- Monitor pending and completed claims.

- Record claim amounts.

- Track final claim outcomes.

- Maintain traceability between defects, components, and supplier-related costs.

![Q-Insight - Supplier Claim Management](https://raw.githubusercontent.com/KasraSorouri/Q-Insight-assets/master/Screenshots/Claim_Management.png)

### 6. Real-Time Defect Cost Calculation

Understand the financial impact of manufacturing quality issues.

Q-Insight calculates and consolidates:

- Labour costs associated with defect handling and rework.

- Material waste and scrap costs.

- Supplier claim amounts.

- Total cost of non-quality.

Cost information can be analysed at different levels, including individual defects, product families, production lines, and suppliers.

### 7. Quality Analytics & Dashboards

Access consolidated quality information through an operational dashboard.

Key analytical views include:

- Total NOK detections.

- Analysed versus unanalysed defects.

- Top defect trends and classifications.

- Quality performance indicators.

- Defect cost visibility.

### 8. Manufacturing Master Data Management

Centralize the information required to configure quality workflows.

- Products and product groups.

- Materials and recipes/BOMs.

- Rework procedures.

- Production stations and machines.

- Work shifts.

- NOK codes and groups.

- Root Cause Analysis (RCA) codes.

- Defect classification codes.
![Q-Insight - NOK Code Management](https://raw.githubusercontent.com/KasraSorouri/Q-Insight-assets/master/Screenshots/NOK_Code.png)

### 9. User & Access Management

Manage application users and access permissions through a role-based authorisation system.

- User account management.

- Role management.

- Rights and permissions.

- JWT-based authentication.


## Target Industries

**Q-Insight** is designed for manufacturers that require structured quality workflows, defect traceability, and better visibility of non-conformance costs.   

Potential applications include:
- **Automotive manufacturers and Tier 1 / Tier 2 suppliers.**
- **Electronics and electrical equipment manufacturing.**
- **Home appliances and consumer products.**
- **Medical device manufacturing.**
- **Tire and rubber manufacturing.**
- **Heavy equipment and industrial machinery.**
- **Precision engineering and contract manufacturing.**

The platform is particularly relevant to organizations seeking to connect production quality, rework operations, component inspection, and supplier quality management.

## How It Works

Q-Insight connects the major stages of manufacturing quality management into one traceable process.

### Typical operational workflow:

1. Configure products, recipes/BOMs, stations, machines, and quality codes.
2. Register a NOK with detection context and attachments.
3. Analyse root cause and attach evidence.
4. Execute rework; record dismantled materials and reusability.
5. IQC inspects parts sent for incoming quality control.
6. Open and close supplier claims; track cost and outcome.
7. Review cost and KPI dashboards.


## Application Modules

| Module | Main functionality |
| --- | --- |
| **Dashboard** | NOK statistics, analysed defects, and top-N quality trends |
| **Register New NOK** | Defect registration and evidence collection |
| **NOK Analysis** | Root cause investigation and analysis |
| **Rework** | Rework execution and dismantled component tracking |
| **NOK List** | Searchable and traceable defect history |
| **IQC** | Incoming inspection and component disposition |
| **Claim Management** | Supplier claims, statuses, and claim amounts |
| **Product Management** | Products, groups, materials, recipes/BOMs, and rework procedures |
| **System Settings** | Quality codes, RCA codes, stations, machines, and shifts |
| **User Management** | Users, roles, and access rights |



## System Architecture

Q-Insight follows a client-server architecture with a React-based frontend, a Node.js REST API, a relational database, and S3-compatible object storage.

```mermaid
flowchart TB
    subgraph Frontend["Frontend Application"]
        A["React 18 + TypeScript"]
        B["Vite + Material UI"]
        C["React Query + Socket.IO Client"]
        A --- B
        B --- C
    end

    subgraph Backend["Backend API"]
        D["Node.js + Express"]
        E["Sequelize + JWT"]
        F["Socket.IO Server"]
        D --- E
        D --- F
    end

    G[("PostgreSQL Database")]
    H[("MinIO / S3 Object Storage")]

    Frontend <-->|"REST API + Socket.IO"| Backend
    Backend --> G
    Backend --> H
```

---
## Technology Stack

| **Layer** | **Technologies** |
| --- | --- |
| **Frontend** | React 18, TypeScript, Vite |
| **UI Framework** | Material UI |
| **Data Fetching** | React Query, Axios |
| **Routing** | React Router | 
| **Real-Time Communication** | Socket.IO |
| **Backend** | Node.js, Express, TypeScript |
| **ORM** | Sequelize |
| **Database Migrations** | Umzug |
| **Authentication** | JWT, bcrypt |
| **Database** | PostgreSQL |
| **Object Storage** | MinIO / S3-compatible storage |
| **Deployment** | GitHub Actions |
| **Development Environment** | Docker, npm |

The frontend communicates with the backend through REST endpoints and Socket.IO. File uploads are processed through the API and stored in object storage.

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![MinIO](https://img.shields.io/badge/MinIO-C72E49?logo=minio&logoColor=fff)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

## Prerequisites

Before running the project, ensure you have:

- **Node.js 20 or later.**

- **npm.**

- **PostgreSQL 14 or later.**

- **Docker (optional, for local MinIO object storage).**


## Repository Structure

```
Q-Insight/
│
├── Client/                         # React frontend application
│   └── src/
│       ├── modules/
│       │   ├── public/
│       │   ├── usersAndAuthentications/
│       │   └── qualityHub-Settings/
│       │
│       └── configs/                # Frontend configuration
│
├── Server/                         # Express backend application
│   └── src/
│       ├── configs/                # Application, DB and S3 configs
│       ├── migrations/             # Umzug migrations
│       ├── models/                 # Sequelize models
│       └── modules/
│           ├── usersAndAuthentication/
│           └── qualityHub/
│
├── docker-compose.yml              # Local MinIO configuration
│
├── .github/
│   └── workflows/                  # CI and deployment workflows
│
└── README.md

```

## Getting Started

Follow these steps to run Q-Insight locally.

### 1. Clone the Repository
```shell
git clone <repository-url>
cd Q-Insight
```
Install backend dependencies:
```shell
cd Server
npm install
```
Install frontend dependencies:
```shell
cd ../Client
npm install
```
### 2. Configure Object Storage (MinIO)
Q-Insight uses S3-compatible object storage for defect images and attachments.

From the repository root, start the local MinIO service:
```shell
docker compose up -d
```
**Default local endpoints:**

| Service | Address |
| --- | --- |
| **MinIO API** | http://localhost:9000 |
| **MinIO Console** | http://localhost:9001 |

**Default development credentials:**

- **Username:** admin

- **Password:** password

Create a bucket named **q-insight**, or configure **S3_BUCKET_NAME** to match your bucket.

**Note:** The default credentials are intended for local development only. Use secure credentials in production.

MinIO data is persisted under **../Data/minio_data/** relative to the **docker-compose.yml** file.

### 3. Configure the Backend

Create a **.env** file inside the **Server/** directory.
```bash
# Application Configuration
PORT=3006
ENVIRONMENT=dev

# PostgreSQL Database
DATABASE_URI=postgres://USER:PASSWORD@localhost:5432/qualityhub

# Optional Test Database
# NODE_ENV=test
# TEST_DATABASE_URI=postgres://USER:PASSWORD@localhost:5432/qualityhub_test

# S3 / MinIO Configuration
S3_ENDPOINT=localhost:9000
S3_ACCESS_KEY=admin
S3_SECRET_KEY=password
S3_REGION=us-east-1
S3_BUCKET_NAME=q-insight
```
Make sure PostgreSQL is running and the configured database exists.

**Migration configuration:** The application uses Umzug for database migrations. The **ENVIRONMENT** variable supports **dev**, **test**, and **init** modes, which run pending migrations during startup.

### 4. Configure the Frontend

Create a **.env** file inside the **Client/** directory.

```bash
# Backend API URL
VITE_API_URL=http://localhost:3006/api
```
The frontend development server runs on port **3000**.

The backend API is expected to run on port **3006**.

### 5. Run the Application

Start the backend API:
```sh
cd Server
npm run dev
```
In a separate terminal, start the frontend:
```sh
cd Client
npm run dev
```
Open the application:
```
http://localhost:3000
```
Once the application is running, you can sign in and access the available modules according to your assigned permissions.

### 6. Verify the Backend

The backend provides a simple health-check endpoint:
```html
GET http://localhost:3006/api/ping
```
Expected response:  **Pong!**

## Available Scripts

### Backend — Server

Run these commands from the Server/ directory.

| **Command** | **Description** |
| --- | --- |
| **npm run dev** | Start TypeScript development server with watch mode
| **npm run build** | Compile TypeScript into the build directory
| **npm start** | Run the compiled application
| **npm run migrate** | Start the application in migration-oriented init mode
| **npm run lint** | Run ESLint
| **npm run prettier** | Format the source code

### Frontend — Client

Run these commands from the Client/ directory.

| **Command** | **Description** |
| --- | --- |
| **npm run dev** | Start Vite development server
| **npm run build** | Type-check and build the production frontend
| **npm run preview** | Preview the production build
| **npm run lint** | Run ESLint
| **npm run prettier** | Format the source code

## API Overview

All backend API endpoints are organized under the **/api** base path.

### Authentication & Access Management

| **Endpoint** | **Description** |
| --- | --- |
| /api/auth/login | User authentication
| /api/auth/users | User management
| /api/auth/roles | Role management
| /api/auth/rights | Permission management


## Quality Master Data

The following endpoints manage manufacturing and quality configuration:
| **Endpoint** | **Description** |
| --- | --- |
|/api/quality/products | Product data management |  
|/api/quality/product_grps | Product group management |  
|/api/quality/materials  | Managing Materials |
|/api/quality/recipes | Production instructions, BOMs, and cycle times |
|/api/quality/stations | Workstation management |    
|/api/quality/machines | Machine, tool, and equipment management|
|/api/quality/shifts | Shift management |
|/api/quality/reworks | Rework instructions and dismantled-material management |
|/api/quality/nok_codes | Defining NOK Codes |
|/api/quality/nok_grps | NOK group management |
|/api/quality/rca_codes | Defining Root-Cause Codes | 
|/api/quality/class_codes | NOK severity classification |

## Quality Operations

The following endpoints support operational quality workflows:
| **Endpoint** | **Description** |
| --- | --- |
|/api/quality/nok_detect | NOK registration |
|/api/quality/nok_analyses | NOK analysis |
|/api/quality/nok_rcas | Root cause management |  
|/api/quality/nok_rework | NOK Rework |  
|/api/quality/nok_costs | NOK Costs |   
|/api/quality/iqcs | Dismantled-component quality management |  
|/api/quality/claims | Claims Management | 
|/api/quality/dashboard | Reports Dashboard |    
|/api/quality/files | Document Management |

The API uses JWT-based authentication for protected operations.

## Deployment

Q-Insight includes GitHub Actions workflows for automated development checks and deployment.

The deployment pipeline supports:

- Dependency installation.
- Code linting and validation.
- Frontend and backend build processes.
- Render deployment integration.

## Production Requirements

A production deployment requires:

1. A PostgreSQL database with the appropriate application configuration.
2. S3-compatible object storage for images and attachments.
3. A backend environment configured with the required database, storage, and application settings.
4. A production frontend build with VITE_API_URL pointing to the public backend API.
5. Secure management of application secrets and environment variables.

## Contact

**Developer:** Kasra Sorouri  
**Contact:** [CasraSoft.com](https://casrasoft.com)

For product inquiries, technical discussions, collaboration, or business opportunities, feel free to get in touch.

<p align="center">
  Copyright © 2026 CasraSoft.
  <br/>
  <img
    src="https://raw.githubusercontent.com/KasraSorouri/Q-Insight-assets/master/Logos/CasraSoft.svg"
    alt="CasraSoft Logo"
    width="50"
  />
</p>




