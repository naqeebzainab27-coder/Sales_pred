from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import sales, customers, dashboard, reports

app = FastAPI(
    title="AI-Powered BI & Sales Forecasting Platform",
    description="Enterprise-level platform for sales prediction, customer behavior analysis, and business growth trends.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(sales.router, prefix="/api/sales", tags=["Sales"])
app.include_router(customers.router, prefix="/api/customers", tags=["Customers"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["Dashboard"])
app.include_router(reports.router, prefix="/api/reports", tags=["Reports"])

@app.get("/")
def root():
    return {"message": "AI BI Platform API is running", "docs": "/docs"}

@app.get("/health")
def health():
    return {"status": "healthy"}
