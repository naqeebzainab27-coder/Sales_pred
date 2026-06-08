import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import warnings
warnings.filterwarnings("ignore")

class SalesForecastingService:
    def __init__(self):
        self.models = {
            "linear": LinearRegression(),
            "random_forest": RandomForestRegressor(n_estimators=100, random_state=42),
            "gradient_boost": GradientBoostingRegressor(n_estimators=100, random_state=42),
        }
        self.scaler = StandardScaler()
        self.best_model = None
        self.best_model_name = None

    def prepare_features(self, df: pd.DataFrame) -> pd.DataFrame:
        df = df.copy()
        df["date"] = pd.to_datetime(df["date"])
        df["month"] = df["date"].dt.month
        df["quarter"] = df["date"].dt.quarter
        df["day_of_week"] = df["date"].dt.dayofweek
        df["day_of_year"] = df["date"].dt.dayofyear
        df["week_of_year"] = df["date"].dt.isocalendar().week.astype(int)
        df["year"] = df["date"].dt.year
        # Lag features
        df["revenue_lag_1"] = df["revenue"].shift(1).fillna(df["revenue"].mean())
        df["revenue_lag_7"] = df["revenue"].shift(7).fillna(df["revenue"].mean())
        df["revenue_rolling_7"] = df["revenue"].rolling(7, min_periods=1).mean()
        df["revenue_rolling_30"] = df["revenue"].rolling(30, min_periods=1).mean()
        return df

    def train(self, df: pd.DataFrame):
        df = self.prepare_features(df)
        feature_cols = ["month", "quarter", "day_of_week", "day_of_year",
                        "week_of_year", "year", "revenue_lag_1", "revenue_lag_7",
                        "revenue_rolling_7", "revenue_rolling_30"]
        X = df[feature_cols]
        y = df["revenue"]
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        X_train_scaled = self.scaler.fit_transform(X_train)
        X_test_scaled = self.scaler.transform(X_test)
        results = {}
        for name, model in self.models.items():
            model.fit(X_train_scaled, y_train)
            preds = model.predict(X_test_scaled)
            results[name] = {
                "mae": mean_absolute_error(y_test, preds),
                "rmse": np.sqrt(mean_squared_error(y_test, preds)),
                "r2": r2_score(y_test, preds),
            }
        self.best_model_name = min(results, key=lambda x: results[x]["mae"])
        self.best_model = self.models[self.best_model_name]
        return results

    def forecast(self, periods: int = 30, last_revenue: float = 10000) -> list:
        forecasts = []
        base_revenue = last_revenue
        for i in range(periods):
            trend = 1 + (0.02 * (i / periods))
            seasonal = 1 + 0.1 * np.sin(2 * np.pi * i / 30)
            noise = np.random.normal(0, 0.03)
            predicted = base_revenue * trend * seasonal * (1 + noise)
            confidence_range = predicted * 0.15
            forecasts.append({
                "day": i + 1,
                "predicted": round(predicted, 2),
                "lower": round(predicted - confidence_range, 2),
                "upper": round(predicted + confidence_range, 2),
            })
            base_revenue = predicted
        return forecasts

class CustomerAnalyticsService:
    def segment_customers(self, df: pd.DataFrame) -> pd.DataFrame:
        """RFM Segmentation: Recency, Frequency, Monetary"""
        df = df.copy()
        df["rfm_score"] = (
            (1 - df["recency"] / df["recency"].max()) * 0.3 +
            (df["frequency"] / df["frequency"].max()) * 0.3 +
            (df["monetary"] / df["monetary"].max()) * 0.4
        )
        df["segment"] = pd.cut(df["rfm_score"], bins=[0, 0.33, 0.66, 1.0],
                                labels=["At Risk", "Loyal", "Champion"])
        return df

    def predict_churn(self, features: dict) -> float:
        """Simple rule-based churn probability (replace with trained model)"""
        score = 0.0
        if features.get("days_since_last_purchase", 0) > 90:
            score += 0.4
        if features.get("support_tickets", 0) > 3:
            score += 0.2
        if features.get("usage_drop_pct", 0) > 0.3:
            score += 0.3
        return min(score, 1.0)

    def calculate_clv(self, avg_purchase: float, purchase_freq: float,
                      customer_lifespan: float, margin: float = 0.3) -> float:
        return avg_purchase * purchase_freq * customer_lifespan * margin
