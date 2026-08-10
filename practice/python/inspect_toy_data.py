from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parents[2]
counts = pd.read_csv(ROOT / "practice" / "bulk_counts.csv")
meta = pd.read_csv(ROOT / "practice" / "bulk_metadata.csv")

print("Counts shape:", counts.shape)
print("Metadata shape:", meta.shape)
print("Samples:", list(counts.columns[1:]))
print(meta)

library_totals = counts.set_index("gene").sum(axis=0)
print("\nLibrary totals:")
print(library_totals)

# This is only a learning calculation, NOT a replacement for DESeq2-style modeling.
expr = counts.set_index("gene")
sham_mean = expr[[c for c in expr.columns if c.startswith("sham")]].mean(axis=1)
tac_mean = expr[[c for c in expr.columns if c.startswith("tac")]].mean(axis=1)
ratio = (tac_mean + 1) / (sham_mean + 1)
print("\nNaive TAC/sham ratios (for intuition only):")
print(ratio.sort_values(ascending=False))
