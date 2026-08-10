# Complete ordered learning plan

This curriculum is dependency-driven rather than textbook-driven. The uploaded 51-chapter roadmap remains the core, but prerequisites are inserted before the first analysis step that depends on them.

## Stage 0 - Orientation and study system
Set up a learning repository. Use the rule: concept -> tiny exercise -> real file/code -> explain-back -> mastery gate.

## Stage 1 - Molecular biology from zero
Learn cells/tissues, DNA/genes/genomes, RNA/transcription/splicing, proteins/signaling, and chromatin/regulation.

**Gate:** narrate DNA -> RNA -> protein -> cell behavior and distinguish cell type from cell state.

## Stage 2 - Cardiac disease context
Complete roadmap Chapters 1-5: heart function, MI/heart failure, TAC/sham/debanding, cardiac cell types, and molecular circuits.

**Gate:** frame a cardiac omics question as a disease process occurring in specific cells through molecular programs.

## Stage 3 - Sequencing, experimental design, statistics, and data structures
Learn sequencing reads/libraries/barcodes/UMIs, reference builds and annotations, biological vs technical replicates, confounding, effect sizes, p-values/FDR, count distributions, matrices, metadata, sparsity, bias, and QC.

**Gate:** inspect a count matrix plus metadata and identify the replicate, condition, batch, likely confounders, and inferential limits.

## Stage 4 - Omics modalities and file literacy
Complete roadmap Chapters 6-12 and the added omics landscape. Learn what RNA-seq, sc/snRNA-seq, ATAC-seq, proteomics, and metabolomics measure and how their files differ.

**Gate:** for each modality, state measurement, matrix axes, major files, QC, limitations, and valid biological interpretations.

## Stage 5 - Computing foundations
Complete roadmap Chapters 13-16: shell, Git, Conda/Mamba, Python and R. Prioritize Python/pandas first while gaining enough R literacy for Bioconductor/DESeq2/Seurat.

**Gate:** inspect files at the command line, write a small data script, commit it, and recreate the software environment.

## Stage 6 - Reproducible pipelines and compute
Complete roadmap Chapters 17-20: Nextflow, nf-core, containers, and HPC/schedulers.

**Gate:** run a documented test pipeline and explain processes, inputs, outputs, software isolation, resources, and scheduler execution.

## Stage 7 - Bulk RNA-seq hands-on
Revisit Chapter 7 using a real small dataset. Practice QC, count/metadata checks, design formulas, DESeq2 reasoning, effect sizes, adjusted p-values, MA/volcano plots, and pathway interpretation.

**Gate:** produce a defensible differential-expression result and explain it without conflating significance, magnitude, or biological replication.

## Stage 8 - Single-cell and single-nucleus core
Complete roadmap Chapters 8-9 and 21-32. Practice AnnData, QC, filtering, normalization, HVGs, PCA, neighbors, UMAP, clustering, marker genes, annotation, condition-specific DE, pseudobulk, and integration/batch correction.

**Gate:** take a small single-cell dataset through a basic Scanpy workflow and justify each decision biologically and statistically.

## Stage 9 - Regulatory and ATAC analysis
Revisit Chapter 10 and connect accessible chromatin, peaks, motifs, transcription factors, and peak-to-gene hypotheses.

**Gate:** interpret an accessibility change without treating correlation or proximity as proof of regulation.

## Stage 10 - Proteomics and metabolomics
Revisit Chapters 11-12, focusing on RNA/protein discordance, missingness, quantitative scales, metabolism, sample handling, and pathway-level interpretation.

**Gate:** explain what these modalities add to transcriptomics and what measurement limitations remain.

## Stage 11 - Multi-omics integration
Complete roadmap Chapters 33-41. Learn paired vs unpaired data, late/intermediate/early integration, CCA, MOFA+, scVI/totalVI/MultiVI, WNN, pathway enrichment, regulatory-program inference, cell-cell communication, and label transfer.

**Gate:** choose an integration strategy from the experimental design and list the validation checks required before trusting it.

## Stage 12 - Visualization and scientific interfaces
Complete roadmap Chapters 42-49. Learn plot choice, interpretation warnings, documentation, static vs server-backed apps, and how to expose precomputed results safely.

**Gate:** design a data explorer that answers a biological question and prevents common over-interpretations.

## Stage 13 - End-to-end capstone and mastery
Complete Chapters 50-51 and the entire roadmap mastery checklist. Select one public cardiac dataset and produce a reproducible mini-project with README, QC, analysis, figures, biological interpretation, limitations, and a static project page.

**Gate:** receive an unfamiliar omics dataset, ask the right questions, choose valid analysis steps, connect findings to biology, state uncertainty, and make the work reproducible.

## Optional extensions after the core

- Whole-genome/exome and variant analysis
- DNA methylation and histone-modification assays
- Spatial transcriptomics
- CITE-seq and paired single-cell multiome
- Workflow engineering beyond running nf-core
- Statistical modeling and machine learning for high-dimensional biology
- Dataset harmonization and atlas-scale reference mapping
