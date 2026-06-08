# AI-Powered Business Intelligence & Sales Forecasting Platform

Enterprise platform for predicting sales, analyzing customer behavior, and tracking business growth.

---

## 🚀 Quick Start (VS Code — No Docker)

### Prerequisites
- Python 3.10+
- Node.js 18+

### Step 1: Backend Setup

```bash
cd backend
python -m venv venv

# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Backend runs at: http://localhost:8000
API Docs at: http://localhost:8000/docs

### Step 2: Frontend Setup (new terminal)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:3000

---

## 🐳 Docker (Optional)

```bash
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/docs

---

## 📁 Project Structure

```
ai-bi-platform/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI entry point
│   │   ├── api/
│   │   │   ├── sales.py         # Sales endpoints + forecasting
│   │   │   ├── customers.py     # Customer analytics
│   │   │   ├── dashboard.py     # KPI endpoints
│   │   │   └── reports.py       # Executive reports
│   │   ├── models/
│   │   │   ├── models.py        # SQLAlchemy ORM models
│   │   │   └── database.py      # DB connection
│   │   └── services/
│   │       ├── ml_service.py    # ML forecasting (sklearn)
│   │       └── data_service.py  # Sample data generator
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Main layout + nav
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx    # KPIs + charts
│   │   │   ├── Forecasting.jsx  # ML forecast chart
│   │   │   ├── Customers.jsx    # Segmentation + churn
│   │   │   └── Reports.jsx      # Executive summary
│   │   └── utils/api.js         # API helper functions
│   └── package.json
└── docker-compose.yml
```

---

## 🧠 Core Modules

| Module | Description |
|--------|-------------|
| Data Collection | Synthetic data generator (replace with real DB/CSV) |
| Data Cleaning | Pandas-based preprocessing pipeline |
| ML Models | LinearRegression, RandomForest, GradientBoosting |
| Forecasting Engine | Time-series revenue prediction with CI bands |
| KPI Dashboard | Real-time metrics with trend indicators |
| Customer Analytics | RFM segmentation, churn risk scoring, CLV |
| Automated Reports | Executive summary with AI recommendations |

---

## 🛠 Technologies

**Backend:** Python, FastAPI, Pandas, NumPy, Scikit-Learn, SQLAlchemy, Uvicorn  
**Frontend:** React 18, Recharts, Vite, Axios  
**Database:** SQLite (dev) / PostgreSQL (prod)  
**Deploy:** Docker, Nginx

---

## 📈 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/dashboard/kpis | All KPIs |
| GET | /api/sales/monthly-trend | Monthly revenue |
| GET | /api/sales/forecast?periods=30 | ML forecast |
| GET | /api/sales/by-region | Regional breakdown |
| GET | /api/customers/segments | RFM segments |
| GET | /api/customers/churn-risk | At-risk customers |
| GET | /api/reports/executive-summary | Full report |

---

## 🔄 Connecting Real Data

Replace `generate_sales_data()` in `backend/app/services/data_service.py` with your actual PostgreSQL/CSV source:

```python
# Example: load from PostgreSQL
import sqlalchemy
engine = create_engine("postgresql://user:pass@host/db")
df = pd.read_sql("SELECT * FROM sales", engine)
```

---

*Difficulty: Enterprise / Advanced*
