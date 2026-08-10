# Omics Learning Lab v2

A static, self-contained interactive course for learning **cardiac multi-omics bioinformatics from zero biology background**.

The uploaded 78-page roadmap remains intact as the source syllabus. The v2 site changes the learning experience substantially:

- **14 full prerequisite lessons** with multi-section teaching, worked examples, vocabulary, time breakdowns, exercises, answers, and self-checks.
- **51 chapter-specific guided lessons** layered on top of every original roadmap chapter.
- The **original PDF text is preserved separately** inside each chapter rather than being used as the main teaching page.
- **15 browser-based concept labs** for fold change, composition, normalization, QC, AnnData, UMAP, pseudobulk, regulatory circuits, file formats, integration strategy, confounding, multiple testing, matrix interpretation, RNA/protein discordance, and marker-panel annotation.
- **Built-in synthetic practice data** so early exercises work without downloading anything.
- Persistent progress and notes stored in browser `localStorage`.
- Searchable glossary, mastery quiz, ordered curriculum, and optional external resources.

## Start learning

Open `index.html` and begin with **Foundations -> How to use this course**.

The time shown for a foundation is not “reading time.” Each lesson explicitly breaks the time into teaching, worked examples, active recall, and practice. Core concepts are taught inside the site; external resources are optional reinforcement.

## Run locally

No build step is required.

You can open `index.html` directly, but a local web server is recommended because browsers handle local file loading more consistently:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish free with GitHub Pages

1. Create a GitHub repository, for example `omics-learning-lab`.
2. Put **all files and folders from this directory** at the repository root.
3. Commit and push to `main`.
4. Open **Settings -> Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Choose `main` and `/ (root)`.
7. Save. GitHub will provide the Pages URL.

The project is plain HTML/CSS/JavaScript and includes `.nojekyll`, so there is no npm/build pipeline to maintain.

## Repository structure

```text
omics-learning-lab/
├── index.html
├── 404.html
├── .nojekyll
├── README.md
├── START_HERE.md
├── CURRICULUM.md
├── assets/
│   ├── app.js
│   ├── style.css
│   ├── course-source.js       # complete extracted roadmap chapters
│   ├── learning-data.js       # path, glossary, resources, global quiz
│   ├── deep-lessons.js        # 14 self-contained foundation courses
│   └── chapter-guides.js      # guided teaching for all 51 PDF chapters
├── practice/
│   ├── README.md
│   ├── bulk_counts.csv
│   ├── bulk_metadata.csv
│   ├── single_cell_toy.csv
│   ├── atac_peaks.tsv
│   └── python/
│       └── inspect_toy_data.py
└── source/
    └── original-roadmap.pdf
```

## The intended study loop

For each lesson:

1. Learn the concept from the full lesson.
2. Work through the built-in example.
3. Complete the guided practice without notes.
4. Use the relevant interactive lab or supplied toy file.
5. Explain the result in plain language.
6. Mark the lesson complete only when you can pass the mastery questions.

Keep a separate Git repository for your own notebooks, scripts, figures, and mistakes. The course site is the teacher; your repository is the evidence that you can do the work.

## Built-in practice data

The files in `practice/` are synthetic and deliberately small. They exist to teach file literacy, metadata, matrices, QC, and reasoning without requiring an external download.

They are **not** realistic enough for scientific conclusions or publication. Once you understand a workflow using the toy examples, use the public datasets in the resource library for a real mini-project.

## Important hosting/compute distinction

GitHub Pages is static hosting. The teaching site can run HTML/CSS/JavaScript exercises, load precomputed files, and track local progress, but it cannot execute a normal Python/R server.

Real RNA-seq, single-cell, ATAC-seq, proteomics, metabolomics, and multi-omics analyses should run locally, on HPC, in a notebook environment, or another compute service. The results can then be displayed by a static GitHub Pages project.

## Privacy

Never publish identifiable patient data, controlled-access data, passwords, API tokens, private metadata, or institutional secrets in a public GitHub repository. Browser progress/notes in this course remain local to the browser.
