# Built-in practice data

These small files are synthetic and intentionally simple. They exist so the course can be self-contained and you can practice file inspection without downloading external datasets.

- `bulk_counts.csv` - toy gene-by-sample raw counts for sham/TAC mice.
- `bulk_metadata.csv` - sample metadata with balanced batches.
- `single_cell_toy.csv` - tiny cell metadata/expression example including one suspicious mixed/high-count cell and one low-quality cell.
- `atac_peaks.tsv` - toy accessible regions with sham/TAC summary values.
- `python/inspect_toy_data.py` - beginner script for loading and inspecting the bulk toy files.

These data are pedagogical, not biologically realistic enough for scientific conclusions. When the course asks you to run a real statistical method, use a proper package and a real/public dataset after you understand the toy example.
