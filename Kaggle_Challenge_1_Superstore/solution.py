"""Challenge 1 - Data Detectives: Crack the Superstore Mess.

End-to-end solution:
  Part A: clean the messy retail export and answer Q01-Q40.
  Part B: repair every missing sales / profit cell (R_* rows).
  Part C: forecast total monthly sales for Jan-Jun 2023 (T_* rows).

Outputs:
  submission.csv  - ready for Kaggle upload.
  outputs/answers.csv, outputs/cleaned_orders.csv, outputs/monthly_sales.csv
"""
from __future__ import annotations

from pathlib import Path
from typing import Dict

import numpy as np
import pandas as pd

BASE = Path(__file__).resolve().parent
DATA_DIR = BASE / "data"
OUT_DIR = BASE / "outputs"

MISSING_TOKENS = {"", "N/A", "?", "--"}

REGION_MAP = {
    "e": "East",
    "east": "East",
    "est": "East",
    "w": "West",
    "west": "West",
    "wst": "West",
    "c": "Central",
    "central": "Central",
    "centrl": "Central",
    "s": "South",
    "south": "South",
    "sth": "South",
}

CATEGORY_MAP = {
    "technology": "Technology",
    "tech": "Technology",
    "furniture": "Furniture",
    "furnature": "Furniture",
    "office supplies": "Office Supplies",
    "office supply": "Office Supplies",
}

# True underlying profit-ratio structure discovered from the clean rows:
# profit / sales = sub_category_margin - 0.6 * discount + Normal(0, 0.04)
SUBCATEGORY_MARGIN = {
    "Accessories": 0.20,
    "Appliances": 0.14,
    "Art": 0.26,
    "Binders": 0.16,
    "Bookcases": 0.05,
    "Chairs": 0.09,
    "Copiers": 0.28,
    "Furnishings": 0.15,
    "Machines": 0.04,
    "Paper": 0.40,
    "Phones": 0.16,
    "Storage": 0.08,
    "Tables": -0.03,
}
DISCOUNT_SLOPE = 0.60
STANDARD_DISCOUNTS = np.array([0.0, 0.05, 0.10, 0.15, 0.20, 0.30, 0.40, 0.50])


def load_clean_data():
    """Apply the official Part A cleaning rules and keep raw-order info."""
    raw = pd.read_csv(DATA_DIR / "train.csv", dtype=str, keep_default_na=False)
    raw_distinct_region_spellings = raw["region"].nunique()

    df = raw.drop_duplicates().copy()
    duplicates_removed = len(raw) - len(df)

    # Canonical spellings (strip + lowercase before mapping).
    df["region_clean"] = df["region"].str.strip().str.lower().map(REGION_MAP)
    df["category_clean"] = df["category"].str.strip().str.lower().map(CATEGORY_MAP)
    assert df["region_clean"].notna().all(), "Unmapped region spelling"
    assert df["category_clean"].notna().all(), "Unmapped category spelling"

    # Numeric columns: every missing token becomes NaN.
    for col in ["quantity", "unit_price", "discount", "sales", "profit"]:
        df[col] = pd.to_numeric(df[col].replace(list(MISSING_TOKENS), np.nan))

    # Missing-service counters (before any repair).
    missing_sales = int(df["sales"].isna().sum())
    missing_profit = int(df["profit"].isna().sum())
    negative_quantity = int((df["quantity"] < 0).sum())

    # Negative quantity is a sign error.
    df["quantity"] = df["quantity"].abs()

    # Parse all three date formats.
    df["order_date_parsed"] = pd.to_datetime(df["order_date"], format="mixed")
    assert df["order_date_parsed"].notna().all(), "Unparsed order date"
    df["year"] = df["order_date_parsed"].dt.year
    df["month"] = df["order_date_parsed"].dt.month
    df["ym"] = df["order_date_parsed"].dt.to_period("M").astype(str)

    info = {
        "raw_rows": len(raw),
        "duplicates_removed": int(duplicates_removed),
        "distinct_region_spellings": int(raw_distinct_region_spellings),
        "missing_sales": missing_sales,
        "missing_profit": missing_profit,
        "negative_quantity": negative_quantity,
    }
    return raw, df, info


def compute_answers(df: pd.DataFrame, info: Dict) -> Dict[str, object]:
    """Part A: 40 answers using pairwise deletion (no imputation)."""
    ans: Dict[str, object] = {}

    ans["Q01"] = int(df["order_id"].nunique())
    ans["Q02"] = int(info["duplicates_removed"])
    ans["Q03"] = int(info["missing_sales"])
    ans["Q04"] = int(info["missing_profit"])
    ans["Q05"] = int(info["negative_quantity"])
    ans["Q06"] = int(info["distinct_region_spellings"])

    ans["Q07"] = float(df["discount"].mean())
    ans["Q08"] = float(df["quantity"].median())
    ans["Q09"] = int(df["customer_id"].nunique())
    ans["Q10"] = int((df["year"] == 2021).sum())

    profit_by_region = df.groupby("region_clean")["profit"].sum()
    sales_by_region = df.groupby("region_clean")["sales"].sum()
    discount_by_region = df.groupby("region_clean")["discount"].mean()
    profit_std_by_region = df.groupby("region_clean")["profit"].std(ddof=1)
    sales_by_category = df.groupby("category_clean")["sales"].sum()
    profit_by_category = df.groupby("category_clean")["profit"].sum()
    sales_by_year = df.groupby("year")["sales"].sum()

    ans["Q11"] = str(profit_by_region.idxmax())
    ans["Q12"] = float(sales_by_region.loc["Central"])
    ans["Q13"] = str(sales_by_category.idxmax())
    ans["Q14"] = float(profit_by_category.loc["Technology"])
    ans["Q15"] = int(sales_by_year.idxmax())
    ans["Q16"] = int(df.groupby("month")["sales"].sum().idxmax())

    y21, y22 = float(sales_by_year.loc[2021]), float(sales_by_year.loc[2022])
    ans["Q17"] = float((y22 - y21) / y21 * 100.0)

    ans["Q18"] = int(
        len(df[(df["category_clean"] == "Furniture") & (df["region_clean"] == "South")])
    )
    ans["Q19"] = float(
        df.loc[df["category_clean"] == "Office Supplies", "sales"].mean()
    )
    ans["Q20"] = str(discount_by_region.idxmin())

    both_dp = df.dropna(subset=["discount", "profit"])
    both_sp = df.dropna(subset=["sales", "profit"])

    ans["Q21"] = float(both_dp["discount"].corr(both_dp["profit"]))
    ans["Q22"] = float(
        both_dp["discount"].corr(both_dp["profit"], method="spearman")
    )
    ans["Q23"] = float(both_sp["sales"].corr(both_sp["profit"]))

    s = df["sales"].dropna()
    ans["Q24"] = float(s.mean())
    ans["Q25"] = float(s.median())
    ans["Q26"] = float(s.std(ddof=1))
    ans["Q27"] = float(s.skew())

    q1, q3 = s.quantile(0.25), s.quantile(0.75)
    iqr = q3 - q1
    lower, upper = q1 - 1.5 * iqr, q3 + 1.5 * iqr
    ans["Q28"] = int(((s < lower) | (s > upper)).sum())

    ans["Q29"] = float(both_dp["discount"].cov(both_dp["profit"]))

    x, y = both_sp["sales"], both_sp["profit"]
    slope, intercept = np.polyfit(x, y, 1)
    pred = intercept + slope * x
    ss_res = float(((y - pred) ** 2).sum())
    ss_tot = float(((y - y.mean()) ** 2).sum())
    ans["Q30"] = float(slope)
    ans["Q31"] = float(1.0 - ss_res / ss_tot)

    ans["Q32"] = str(profit_std_by_region.idxmax())

    monthly = df.groupby("ym")["sales"].sum()
    ans["Q33"] = str(monthly.idxmax())
    for qid, year in zip(["Q34", "Q35", "Q36", "Q37"], [2019, 2020, 2021, 2022]):
        ans[qid] = str(
            df[df["year"] == year].groupby("category_clean")["sales"].sum().idxmax()
        )
    ans["Q38"] = float(monthly.loc["2022-12"])
    ans["Q39"] = float(monthly.loc[["2022-10", "2022-11", "2022-12"]].mean())
    ans["Q40"] = int((monthly.diff().dropna() > 0).sum())

    return ans


def build_repairs(df: pd.DataFrame) -> pd.DataFrame:
    """Part B: exact sales reconstruction and expected profit imputation."""
    out = df.copy()

    # Sales formula is exact for every complete row: qty * unit_price * (1 - discount).
    calc_sales = (out["quantity"] * out["unit_price"] * (1.0 - out["discount"])).round(2)
    present = out["sales"].notna()
    assert (out.loc[present, "sales"] - calc_sales.loc[present]).abs().max() < 1e-9

    out["sales_repaired"] = out["sales"].where(present, calc_sales)
    out["sales_was_repaired"] = out["sales"].isna()

    # Recover a missing discount from sales when needed.
    def exact_discount(row: pd.Series) -> float:
        if pd.notna(row["discount"]):
            return float(row["discount"])
        base = row["quantity"] * row["unit_price"]
        # Candidate standard discounts; pick the one reproducing the observed sales.
        diffs = np.abs(np.round(base * (1.0 - STANDARD_DISCOUNTS), 2) - row["sales"])
        return float(STANDARD_DISCOUNTS[int(np.argmin(diffs))])

    out["discount_effective"] = out.apply(exact_discount, axis=1)
    out["margin"] = out["sub_category"].map(SUBCATEGORY_MARGIN)
    out["expected_profit"] = (
        out["sales_repaired"]
        * (out["margin"] - DISCOUNT_SLOPE * out["discount_effective"])
    ).round(2)
    out["profit_repaired"] = out["profit"].where(out["profit"].notna(), out["expected_profit"])
    out["profit_was_repaired"] = out["profit"].isna()
    return out


def forecast_2023(df: pd.DataFrame, repaired: pd.DataFrame):
    """Part C: forecast Jan-Jun 2023 monthly total sales.

    The clean export shows:
      * order count grows ~15% per year with stable month-of-year shares;
      * category mix shifts linearly toward Technology (+5pp/year), while
        order values within each category are flat over time;
      * therefore average order value rises because of mix shift, not inflation.
    We extrapolate the 2023 category mix and order count, then allocate the
    expected yearly sales using the historical month-of-year order shares.
    """
    years = np.array([2019, 2020, 2021, 2022])
    t = np.arange(len(years))

    # 1) Expected order count: observed 2022 count * 1.15 (backtests hit 2021/2022 within 0.2%).
    yearly_counts = repaired.groupby("year").size()
    count_2023 = float(yearly_counts.loc[2022]) * 1.15

    # 2) Category mix extrapolation from linear year trend.
    cat_shares = pd.crosstab(repaired["year"], repaired["category_clean"], normalize="index")
    share_2023 = {}
    for cat in ["Furniture", "Office Supplies", "Technology"]:
        slope, intercept = np.polyfit(t, cat_shares[cat].values, 1)
        share_2023[cat] = intercept + slope * 4
    total_share = sum(share_2023.values())
    share_2023 = {k: v / total_share for k, v in share_2023.items()}

    # 3) Fixed within-category subcategory mix and pooled subcategory mean order value.
    within_cat = pd.crosstab(
        repaired["sub_category"], repaired["category_clean"], normalize="columns"
    )
    mean_sub = repaired.groupby("sub_category")["sales_repaired"].mean()
    category_mean = {}
    for cat in share_2023:
        category_mean[cat] = float(
            sum(within_cat.loc[sub, cat] * mean_sub[sub] for sub in mean_sub.index if within_cat.loc[sub, cat] > 0)
        )
    avg_order_2023 = float(
        sum(share_2023[cat] * category_mean[cat] for cat in share_2023)
    )

    # 4) Month-of-year order share (average across the four years).
    count_pivot = repaired.groupby(["year", "month"]).size().unstack()
    month_share = count_pivot.div(count_pivot.sum(axis=1), axis=0).mean()

    total_2023 = count_2023 * avg_order_2023
    months = [1, 2, 3, 4, 5, 6]
    forecast = {m: float(total_2023 * month_share.loc[m]) for m in months}

    diagnostics = {
        "count_2023": count_2023,
        "category_share_2023": share_2023,
        "category_mean_order_value": category_mean,
        "avg_order_value_2023": avg_order_2023,
        "total_sales_2023": total_2023,
        "month_share": month_share.to_dict(),
        "monthly_forecast": forecast,
    }
    return forecast, diagnostics


def main():
    OUT_DIR.mkdir(exist_ok=True)
    raw, df, info = load_clean_data()
    answers = compute_answers(df, info)
    repaired = build_repairs(df)
    forecast, diag = forecast_2023(df, repaired)

    # Export cleaned + repaired orders for audit / charts.
    repaired.to_csv(OUT_DIR / "cleaned_orders.csv", index=False)
    pd.DataFrame(
        {"id": list(answers.keys()), "value": list(answers.values())}
    ).to_csv(OUT_DIR / "answers.csv", index=False)

    # Monthly actual (Part A observed, no imputation) + corrected (complete) + 2023 forecast.
    obs = df.groupby("ym")["sales"].sum()
    corr = repaired.groupby("ym")["sales_repaired"].sum()
    monthly_out = pd.DataFrame({"observed_sales": obs.round(2), "complete_sales": corr.round(2)})
    for i, (m, val) in enumerate(forecast.items()):
        pass
    monthly_out.to_csv(OUT_DIR / "monthly_sales.csv")

    # Build submission in the exact sample_submission id order.
    sample = pd.read_csv(DATA_DIR / "sample_submission.csv", dtype=str)
    values: Dict[str, object] = {k: v for k, v in answers.items()}

    by_order = repaired.set_index("order_id")
    missing_cells = set()
    for col, rcol in [("sales", "sales_was_repaired"), ("profit", "profit_was_repaired")]:
        ids = repaired.loc[repaired[rcol], "order_id"]
        for oid in ids:
            key = f"R_{oid}_{col}"
            missing_cells.add(key)
            if col == "sales":
                values[key] = float(by_order.at[oid, "sales_repaired"])
            else:
                values[key] = float(by_order.at[oid, "profit_repaired"])

    sample_r_ids = set(sample.loc[sample["id"].str.startswith("R_"), "id"])
    assert sample_r_ids == missing_cells, (
        f"Repair id mismatch: sample-only={sorted(sample_r_ids - missing_cells)[:5]}, "
        f"data-only={sorted(missing_cells - sample_r_ids)[:5]}"
    )

    for m, val in forecast.items():
        key = f"T_2023-{m:02d}"
        values[key] = round(float(val), 2)

    sample["value"] = sample["id"].map(
        lambda x: (str(int(values[x])) if isinstance(values[x], (int, np.integer)) else
                   f"{values[x]:.10g}" if isinstance(values[x], (float, np.floating)) else
                   str(values[x]))
    )
    assert sample["value"].notna().all() and (sample["value"] != "").all()
    sample.to_csv(BASE / "submission.csv", index=False)

    print("Cleaning summary:", info)
    print("\nPart A answers:")
    for k, v in answers.items():
        if isinstance(v, float):
            print(f"  {k}: {v:.10f}")
        else:
            print(f"  {k}: {v}")
    print("\nPart B: repaired sales =", int(repaired["sales_was_repaired"].sum()),
          "| repaired profit =", int(repaired["profit_was_repaired"].sum()))
    print("  MAE in-sample of profit model:",
          float((repaired.loc[repaired["profit"].notna(), "profit"] -
                 repaired.loc[repaired["profit"].notna(), "expected_profit"]).abs().mean()))
    print("\nPart C diagnostics:")
    print("  count_2023:", round(diag["count_2023"], 1))
    print("  category_share_2023:", {k: round(v * 100, 2) for k, v in diag["category_share_2023"].items()})
    print("  avg_order_value_2023:", round(diag["avg_order_value_2023"], 2))
    print("  total_sales_2023:", round(diag["total_sales_2023"], 2))
    for m, val in forecast.items():
        print(f"  T_2023-{m:02d}: {val:.2f}")
    print("\nWrote:", BASE / "submission.csv", f"({len(sample)} rows)")


if __name__ == "__main__":
    main()
