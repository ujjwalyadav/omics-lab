# Omics Learning Lab

A static, interactive learning site for **Cardiac Multi-Omics Bioinformatics**, designed for a learner with no prior biology background.

The site preserves the uploaded roadmap's full 51-chapter course and mastery checklist, then adds prerequisite lessons, ordered mastery gates, interactive concept labs, notes, progress tracking, glossary terms, and curated external resources.

## Run locally

No build step is required.

Option 1: open `index.html` directly in a browser.

Option 2 (recommended): serve the folder locally:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish free with GitHub Pages

1. Create a new GitHub repository, for example `omics-learning-lab`.
2. Upload **all files and folders in this directory** to the repository root.
3. Commit and push to the `main` branch.
4. In GitHub, open **Settings -> Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. GitHub will show the public Pages URL after deployment.

Because this project is plain HTML/CSS/JavaScript and includes `.nojekyll`, there is no package installation or build pipeline to maintain.

## Repository structure

```text
omics-learning-lab/
├── index.html
├── 404.html
├── .nojekyll
├── README.md
├── CURRICULUM.md
├── assets/
│   ├── app.js
│   ├── style.css
│   ├── course-source.js
│   └── learning-data.js
└── source/
    └── original-roadmap.pdf
```

## What is interactive

- Persistent lesson completion in browser `localStorage`
- Personal lesson notes stored locally in the browser
- Searchable 51-chapter PDF course
- 14 added prerequisite lessons
- Full ordered curriculum with mastery gates
- Log2 fold-change calculator
- Bulk-composition confounding simulator
- Tiny count-matrix normalization lab
- Single-cell QC threshold playground
- AnnData structure explorer
- UMAP interpretation/caution lab
- Pseudobulk replicate lab
- Multi-omics fibrosis-circuit ordering exercise
- File-format matching exercise
- Multi-omics integration strategy helper
- 20-question mastery quiz
- Searchable glossary
- Filterable external resource library

## Important hosting/compute distinction

GitHub Pages is static hosting. This learning site therefore performs only lightweight browser-side exercises. Real RNA-seq, single-cell, ATAC-seq, proteomics, metabolomics, and multi-omics analyses should run in an appropriate Python/R/local/HPC/cloud notebook environment. Precomputed tables and figures can then be added to a static GitHub Pages project.

The roadmap chapters on Streamlit, Dash, and Shiny are preserved because they are relevant scientific dashboard tools, but their standard deployments generally require application runtimes rather than plain static GitHub Pages.

## Privacy

Do not put identifiable patient data, restricted datasets, passwords, access tokens, or other confidential information in a public repository. The included progress and notes features stay in the learner's own browser and are not uploaded anywhere by this site.
