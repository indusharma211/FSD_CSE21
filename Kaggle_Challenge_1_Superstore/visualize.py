"""Create static and interactive charts for the Superstore challenge story."""
from __future__ import annotations

from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import plotly.express as px
import seaborn as sns

BASE = Path(__file__).resolve().parent
OUT = BASE / "outputs"
CHARTS = BASE / "charts"
CHARTS.mkdir(exist_ok=True)

plt.rcParams.update(
    {
        "figure.dpi": 150,
        "font.family": "DejaVu Sans",
        "axes.titleweight": "bold",
        "axes.titlesize": 13,
        "axes.labelsize": 10,
        "axes.edgecolor": "#cbd5e1",
        "axes.linewidth": 0.8,
        "figure.facecolor": "white",
        "axes.facecolor": "white",
    }
)
sns.set_style("whitegrid")

orders = pd.read_csv(OUT / "cleaned_orders.csv")
sub = pd.read_csv(BASE / "submission.csv", dtype=str)


def save(fig, name: str):
    path = CHARTS / name
    fig.savefig(path, bbox_inches="tight", facecolor="white")
    plt.close(fig)
    print("wrote", path)


# 1. Monthly sales trend + 2023 forecast -------------------------------------------------
monthly = orders.assign(ym=pd.to_datetime(orders["order_date_parsed"]).dt.to_period("M").astype(str))
obs = monthly.groupby("ym")["sales"].sum()
complete = monthly.groupby("ym")["sales_repaired"].sum()
t = sub[sub["id"].str.startswith("T_")].copy()
t["month"] = t["id"].str.replace("T_", "", regex=False)
t["value"] = t["value"].astype(float)

fig, ax = plt.subplots(figsize=(12, 5.2))
x = np.arange(len(complete))
ax.plot(x, obs.reindex(complete.index).values, color="#94a3b8", lw=1.4, ls="--",
        label="Observed sales (Part A, missing excluded)")
ax.plot(x, complete.values, color="#2563eb", lw=2.4, label="Complete sales (repaired)")
fx = np.arange(len(complete), len(complete) + len(t))
ax.plot(fx, t["value"].values, color="#f97316", lw=2.6, marker="o", ms=5,
        label="2023 Jan-Jun forecast")
ax.axvspan(len(complete) - 0.5, len(complete) + len(t) - 0.5, color="#fff7ed", zorder=0)
ticks = list(range(0, len(complete), 6)) + list(fx)
labels = list(complete.index[::6]) + list(t["month"])
ax.set_xticks(ticks)
ax.set_xticklabels(labels, rotation=45, ha="right", fontsize=8)
ax.set_ylabel("Total sales ($)")
ax.set_title("Monthly sales 2019-2022 and 2023 forecast")
ax.legend(frameon=False, loc="upper left")
ax.yaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v, _: f"${v/1000:,.0f}k"))
fig.tight_layout()
save(fig, "01_monthly_sales_trend.png")

# 2. Regional profit -------------------------------------------------------------------
region = (
    orders.groupby("region_clean")
    .agg(sales=("sales", "sum"), profit=("profit", "sum"), discount=("discount", "mean"))
    .reset_index()
    .sort_values("profit")
)
fig, ax = plt.subplots(figsize=(8, 4.4))
colors = ["#dc2626" if v < 0 else "#16a34a" for v in region["profit"]]
bars = ax.barh(region["region_clean"], region["profit"], color=colors)
ax.axvline(0, color="#334155", lw=1)
for bar, v in zip(bars, region["profit"]):
    ax.text(v + (3500 if v >= 0 else -3500), bar.get_y() + bar.get_height() / 2,
            f"${v:,.0f}", va="center", ha="left" if v >= 0 else "right", fontsize=9)
ax.set_xlabel("Total profit ($)")
ax.set_title("Profit by region: Central is the only loss-making region")
ax.xaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v, _: f"${v/1000:,.0f}k"))
fig.tight_layout()
save(fig, "02_region_profit.png")

# 3. Category sales by year ------------------------------------------------------------
cat_year = orders.groupby(["year", "category_clean"])["sales"].sum().reset_index()
fig, ax = plt.subplots(figsize=(9, 4.8))
sns.barplot(data=cat_year, x="year", y="sales", hue="category_clean", ax=ax,
            palette={"Technology": "#2563eb", "Furniture": "#7c3aed", "Office Supplies": "#10b981"})
ax.set_title("Category sales by year: Technology takes the lead in 2021")
ax.set_xlabel("Year")
ax.set_ylabel("Total sales ($)")
ax.yaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v, _: f"${v/1e6:.1f}M"))
ax.legend(title="Category", frameon=False)
fig.tight_layout()
save(fig, "03_category_sales_by_year.png")

# 4. Discount vs profit ratio -----------------------------------------------------------
d = orders.dropna(subset=["profit"]).copy()
d["ratio"] = d["profit"] / d["sales_repaired"]
binned = d.groupby("discount_effective", observed=True)["ratio"].agg(["mean", "std", "count"]).reset_index()
fig, ax = plt.subplots(figsize=(9, 4.8))
ax.scatter(d["discount_effective"], d["ratio"], s=6, alpha=0.08, color="#64748b", label="Orders")
ax.errorbar(binned["discount_effective"], binned["mean"], yerr=binned["std"], fmt="o-",
            color="#dc2626", lw=2, capsize=3, label="Mean +/- 1 SD")
xx = np.linspace(0, 0.5, 100)
for margin, label in [(0.40, "Paper margin 0.40"), (0.16, "Binders margin 0.16"), (-0.03, "Tables margin -0.03")]:
    ax.plot(xx, margin - 0.6 * xx, lw=1, ls="--", alpha=0.7)
ax.set_xlabel("Discount")
ax.set_ylabel("Profit / sales")
ax.set_title("Discount vs profit ratio: slope is about -0.6 across sub-categories")
ax.legend(frameon=False, loc="upper right")
fig.tight_layout()
save(fig, "04_discount_profit.png")

# 5. Category mix and 2023 extrapolation -------------------------------------------------
shares = (
    orders.groupby(["year", "category_clean"]).size().unstack()
    .pipe(lambda x: x.div(x.sum(axis=1), axis=0))
)
future = pd.DataFrame(index=[2023], columns=shares.columns, dtype=float)
t0 = np.array([2019, 2020, 2021, 2022])
for c in shares.columns:
    slope, intercept = np.polyfit(t0, shares[c].values, 1)
    future.loc[2023, c] = intercept + slope * 2023
future = future.div(future.sum(axis=1), axis=0)
allshares = pd.concat([shares, future])
allshares.index.name = "year"
fig, ax = plt.subplots(figsize=(8.5, 4.8))
sns.lineplot(data=allshares.reset_index().melt(id_vars="year", var_name="Category", value_name="Share"),
             x="year", y="Share", hue="Category", marker="o", lw=2, ax=ax,
             palette={"Technology": "#2563eb", "Furniture": "#7c3aed", "Office Supplies": "#10b981"})
ax.axvline(2022.5, color="#94a3b8", ls="--", lw=1)
ax.text(2022.58, 0.52, "extrapolated", fontsize=8, color="#64748b")
ax.yaxis.set_major_formatter(matplotlib.ticker.PercentFormatter(1.0))
ax.set_title("Category mix shift: Technology gains ~5 percentage points per year")
ax.set_xlabel("Year")
ax.set_ylabel("Share of orders")
ax.legend(frameon=False)
fig.tight_layout()
save(fig, "05_category_mix_forecast.png")

# Interactive animated category bar chart (Plotly) --------------------------------------
fig = px.bar(
    cat_year,
    x="category_clean",
    y="sales",
    color="category_clean",
    animation_frame="year",
    range_y=[0, cat_year["sales"].max() * 1.1],
    color_discrete_map={"Technology": "#2563eb", "Furniture": "#7c3aed", "Office Supplies": "#10b981"},
    title="Category sales by year (animated)",
    labels={"category_clean": "Category", "sales": "Total sales ($)", "year": "Year"},
)
fig.update_layout(template="plotly_white", showlegend=False)
fig.write_html(CHARTS / "category_sales_animated.html", include_plotlyjs="cdn")
print("wrote", CHARTS / "category_sales_animated.html")
