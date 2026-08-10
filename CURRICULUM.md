# Complete ordered learning plan - v2

The course is dependency-driven. The original 51 roadmap chapters remain intact, but prerequisite concepts are taught before they are needed.

A suggested pace is **6-8 focused hours per week for about 5 months**. Move more slowly if you are learning programming at the same time.

## Stage 0 - How to learn and work reproducibly

**Content:** Foundation F0

Learn the study loop, project organization, explain-back practice, and error logging.

**Output:** a personal Git repository with README, notes, scripts, data folders, results, and `mistakes.md`.

**Gate:** explain why analysis decisions matter more than memorizing commands.

## Stage 1 - Biology from zero

**Content:** Foundations F1-F5

- biological hierarchy: organ -> tissue -> cell type -> cell state -> molecule
- DNA, genes, chromosomes, transcripts, exons, introns
- RNA production, splicing, abundance, turnover
- proteins, receptors, signaling, phosphorylation, transcription factors
- chromatin, promoters, enhancers, motifs, accessibility

**Built-in labs:** bulk composition, molecular circuit

**Gate:** narrate stimulus -> signaling -> regulation -> RNA/protein -> cell behavior and distinguish cell identity from state.

## Stage 2 - Sequencing and experimental design

**Content:** Foundations F6-F8

- libraries, reads, FASTQ, paired-end sequencing, depth
- cell/sample barcodes and UMIs
- genome assemblies, GTF/GFF, BED/BAM/bigWig
- gene identifiers and orthology
- biological vs technical replicates
- controls, batches, confounding, pairing, pseudoreplication

**Built-in practice:** `bulk_counts.csv`, `bulk_metadata.csv`, `single_cell_toy.csv`, `atac_peaks.tsv`

**Gate:** receive a count matrix + metadata and correctly identify the experimental unit, condition, batch structure, and major design risks.

## Stage 3 - Statistics and data structures

**Content:** Foundations F9-F11

- distributions, variance, sampling uncertainty
- effect size, fold change, log2FC
- p-values and what they do not mean
- multiple testing and FDR
- negative-binomial intuition for count data
- matrices, metadata, joins, long/wide tables, sparse storage
- measurement noise, bias, missingness, and QC

**Built-in labs:** log2FC, multiple testing, matrix-cell interpretation, QC thresholds

**Gate:** interpret a differential-expression row without conflating effect size, statistical evidence, and biological importance.

## Stage 4 - Reproducibility, responsibility, and the omics landscape

**Content:** Foundations F12-F13

- provenance, immutable raw data, environments, containers, privacy
- genomics, methylomics, histone assays, CITE-seq, multiome, spatial omics

**Gate:** choose an omics modality from a biological question and state what it directly measures.

## Stage 5 - Cardiac biological context

**Content:** Original roadmap Chapters 1-5 + their new guided lessons

- heart function
- MI, HFrEF, HFpEF
- TAC, sham, debanding
- cardiac cell types
- molecular circuits

**Gate:** frame a cardiac disease question as a process occurring in particular cells through molecular programs.

## Stage 6 - Omics modalities

**Content:** Chapters 6-12 + guided lessons

- bulk RNA-seq
- scRNA-seq
- snRNA-seq
- ATAC-seq
- proteomics
- metabolomics

**Gate:** for each modality, state the physical measurement, matrix axes, key files, QC issues, limitations, and valid biological claims.

## Stage 7 - Computing foundations

**Content:** Chapters 13-20 + guided lessons

- Linux shell
- Git
- Conda/Mamba
- Python and R
- Nextflow
- nf-core
- containers
- HPC/schedulers

**Gate:** inspect files, run a small script, version the work, recreate an environment, and explain how a pipeline runs across samples.

## Stage 8 - Bulk RNA-seq mini-project

Return to Chapter 7 using a real public dataset after completing the toy exercises.

**Deliverable:** README, sample metadata audit, QC summary, differential-expression table, MA/volcano plot, pathway analysis, and a short interpretation with limitations.

## Stage 9 - Single-cell / single-nucleus analysis

**Content:** Chapters 21-32 + guided lessons

- AnnData/h5ad
- QC/filtering
- normalization
- HVGs
- PCA
- UMAP
- clustering
- markers
- annotation
- pseudobulk differential expression
- integration/batch correction

**Built-in labs:** AnnData, QC, UMAP caution, pseudobulk, marker-panel annotation

**Gate:** take a small dataset through a defensible Scanpy workflow and justify each decision biologically and statistically.

## Stage 10 - Regulatory analysis

**Content:** Chapter 10 revisited + Chapters 39-40 where relevant

Learn peaks, motifs, TF programs, peak-to-gene links, enrichment, and evidence strength.

**Gate:** write a regulatory hypothesis without turning correlation or proximity into causal proof.

## Stage 11 - Proteomics and metabolomics

**Content:** Chapters 11-12 revisited

Focus on missingness, quantitative scales, RNA/protein discordance, metabolic state, sampling, and pathway interpretation.

**Built-in lab:** RNA/protein discordance

## Stage 12 - Multi-omics integration

**Content:** Chapters 33-41 + guided lessons

- paired versus unpaired data
- early/intermediate/late integration
- CCA
- MOFA+
- scVI / totalVI / MultiVI
- WNN
- pathways
- regulatory programs
- label transfer

**Gate:** choose an integration strategy from the actual experimental design and write the validation checks required before trusting it.

## Stage 13 - Visualization and scientific interfaces

**Content:** Chapters 42-49 + guided lessons

- scientific visualization
- dashboards
- Streamlit
- Dash/Plotly
- Shiny
- HTML/CSS/JavaScript
- APIs and static JSON
- documentation and interpretation warnings

**Gate:** design an explorer that answers a biological question without enabling invalid inference.

## Stage 14 - Capstone and mastery

**Content:** Chapters 50-51 + the complete original mastery checklist

Choose a public cardiac omics dataset and produce:

- study/design audit
- reproducible environment
- QC
- analysis
- figures/tables
- pathway or multi-omics interpretation
- limitations
- README
- static GitHub Pages project summarizing the work

**Final gate:** receive an unfamiliar omics project and know what to ask, what to inspect, which method is defensible, what the result means, and what you still cannot claim.
