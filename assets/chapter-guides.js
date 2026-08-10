window.CHAPTER_GUIDES = {
  "1": {
    "bigIdea": "The heart is a pump built from many interacting cell types. Omics becomes meaningful when molecular changes are tied back to force generation, blood flow, tissue structure, and specific cardiac cell populations.",
    "sections": [
      {
        "title": "Follow the blood and the workload",
        "body": "The right heart sends deoxygenated blood to the lungs; the left heart sends oxygenated blood to systemic circulation. The left ventricle normally works against higher pressure, which is why pressure-overload models and left-ventricular tissue appear often in cardiac omics."
      },
      {
        "title": "Think of the heart as an ecosystem",
        "body": "Cardiomyocytes generate force, fibroblasts maintain matrix, endothelial cells line vessels, mural cells support vascular tone and stability, and immune cells survey and respond to injury. A tissue-level molecular signal is therefore a mixture of cell identities, cell states, and composition."
      },
      {
        "title": "Connect physiology to molecular readouts",
        "body": "When the heart is stressed, cells can alter metabolism, contractile proteins, inflammatory signals, extracellular matrix, calcium handling, and survival programs. The analyst’s job is to translate those molecular programs back into a plausible tissue phenotype."
      }
    ],
    "worked": {
      "title": "From pressure to data",
      "steps": [
        "Higher afterload makes the left ventricle work harder.",
        "Cardiomyocytes may hypertrophy and change stress/contractile genes.",
        "Fibroblasts may activate matrix programs.",
        "Endothelial and immune states may change.",
        "Bulk RNA-seq sees the mixture; single-cell/nucleus data can separate cell populations."
      ]
    },
    "handsOn": [
      "Draw the four chambers and arrows of blood flow.",
      "List five heart cell types and one function of each.",
      "For “collagen RNA increased in LV tissue,” write two possible explanations."
    ],
    "pitfalls": [
      "Treating the heart as only cardiomyocytes.",
      "Assuming a tissue-level change happened inside every cell.",
      "Using a molecular marker without asking what physiological process it represents."
    ],
    "checks": [
      "Why is the left ventricle central in many pressure-overload studies?",
      "Why can the same bulk gene change have multiple cellular explanations?"
    ],
    "prereqs": [
      "f1"
    ]
  },
  "2": {
    "bigIdea": "MI and heart failure are not single molecular states. They are clinical/pathophysiological contexts that involve injury, inflammation, remodeling, fibrosis, vascular dysfunction, and altered mechanics in different proportions.",
    "sections": [
      {
        "title": "MI is an injury sequence",
        "body": "A myocardial infarction begins with insufficient blood supply to myocardium, producing ischemic injury and cell death. The subsequent data may reflect not only damaged cardiomyocytes but immune infiltration, wound healing, angiogenesis, and scar formation."
      },
      {
        "title": "Heart failure describes impaired pump/filling function",
        "body": "HFrEF emphasizes reduced systolic ejection; HFpEF often involves preserved EF with impaired filling, stiffness, microvascular dysfunction, inflammation, and metabolic comorbidity. Molecular signatures can overlap, so labels do not map one-to-one to pathways."
      },
      {
        "title": "Remodeling links injury to chronic phenotype",
        "body": "Remodeling includes hypertrophy, fibrosis, altered metabolism, cell death, matrix changes, and electrical/mechanical adaptation. Omics questions should specify the disease stage and sample timing because acute injury and chronic remodeling can look very different."
      }
    ],
    "worked": {
      "title": "Interpret the same gene in context",
      "steps": [
        "An inflammatory gene rises 24 h after MI: acute immune recruitment is plausible.",
        "The same gene rises months later in HF: chronic inflammatory signaling is plausible.",
        "The direction alone is insufficient; timing, cell type, disease model, and comparison define meaning."
      ]
    },
    "handsOn": [
      "Write MI as a causal chain from blocked blood flow to scar/remodeling.",
      "Explain HFrEF versus HFpEF without using only “low EF/high EF.”",
      "Choose three pathways you would expect after acute MI and three in chronic fibrosis."
    ],
    "pitfalls": [
      "Calling heart failure “the heart stopping.”",
      "Assuming HFpEF is mild because EF is preserved.",
      "Ignoring sampling time when interpreting disease signatures."
    ],
    "checks": [
      "What biological processes follow MI beyond cardiomyocyte death?",
      "Why can HFpEF and HFrEF require different mechanistic interpretations?"
    ],
    "prereqs": [
      "f1",
      "f4"
    ]
  },
  "3": {
    "bigIdea": "Experimental disease models are controlled perturbations. TAC, sham, and debanding are valuable because they define contrasts that isolate pressure overload, surgical handling, and reversibility.",
    "sections": [
      {
        "title": "TAC creates a defined mechanical perturbation",
        "body": "Constriction of the transverse aorta increases resistance against which the left ventricle pumps. The resulting pressure overload can induce hypertrophy, fibrosis, inflammation, vascular changes, and eventual decompensation."
      },
      {
        "title": "Sham is a causal control",
        "body": "Sham animals undergo comparable anesthesia, incision, handling, and surgical exposure without the constriction. Comparing TAC to sham helps attribute differences to the pressure-overload component rather than the surgery itself."
      },
      {
        "title": "Debanding turns the model into a reversibility experiment",
        "body": "Removing the constriction asks which molecular programs return toward baseline, remain persistently altered, or newly appear during recovery. This creates richer hypotheses than a simple disease-versus-control comparison."
      }
    ],
    "worked": {
      "title": "Three-pattern reasoning",
      "steps": [
        "Gene A: sham low, TAC high, deband low → reversible stress-associated program.",
        "Gene B: sham low, TAC high, deband high → persistent remodeling/memory candidate.",
        "Gene C: sham high, TAC low, deband high → recovery of a function-associated program.",
        "These patterns are hypotheses; they still require replication and cell-type context."
      ]
    },
    "handsOn": [
      "Make a 3-column sham/TAC/deband table for five hypothetical genes.",
      "Classify each as reversible, persistent, or recovery-like.",
      "State what additional data would strengthen each interpretation."
    ],
    "pitfalls": [
      "Treating sham as “no treatment.”",
      "Calling a persistent gene causal without perturbation.",
      "Ignoring time since TAC/debanding."
    ],
    "checks": [
      "What does sham control for?",
      "What new question does debanding answer that TAC alone cannot?"
    ],
    "prereqs": [
      "f8"
    ]
  },
  "4": {
    "bigIdea": "Single-cell analysis depends on recognizing cardiac cell identities and states from combinations of function, marker genes, morphology, and context—not from one favorite marker.",
    "sections": [
      {
        "title": "Cardiomyocytes",
        "body": "Large contractile cells with sarcomeres, high energetic demand, calcium-handling machinery, and specialized ion channels. Adult cardiomyocytes are difficult to recover intact, making snRNA-seq common in heart."
      },
      {
        "title": "Fibroblast and vascular compartments",
        "body": "Fibroblasts maintain extracellular matrix and become activated during fibrosis. Endothelial cells line vessels and regulate exchange, angiogenesis, inflammation, and microvascular function. Smooth muscle cells and pericytes support vessels but can share markers with fibroblast-like populations."
      },
      {
        "title": "Immune cells are diverse states, not one cluster",
        "body": "Macrophages, monocytes, neutrophils, T cells, B cells, and dendritic cells have distinct roles. Injury can change both their abundance and their activation state. Marker panels and reference atlases are more reliable than a single gene."
      }
    ],
    "worked": {
      "title": "Annotate by evidence bundles",
      "steps": [
        "Cluster expresses PECAM1/KDR/EMCN-like endothelial program → endothelial evidence.",
        "Cluster expresses COL1A1/DCN/LUM-like ECM program → fibroblast evidence.",
        "Cluster expresses PTPRC plus myeloid genes → immune/myeloid evidence.",
        "A mixed fibroblast+immune signature may indicate doublets or a transitional/contaminated state; inspect multiple features."
      ]
    },
    "handsOn": [
      "Create a table: cell type, core function, 3 marker categories, disease-state example.",
      "For an ambiguous pericyte/smooth-muscle cluster, list evidence you would inspect before naming it."
    ],
    "pitfalls": [
      "Annotating from one marker.",
      "Assuming every cluster is a cell type.",
      "Ignoring species differences in marker symbols and disease-induced state changes."
    ],
    "checks": [
      "What distinguishes cell type from cell state?",
      "Why are pericytes and smooth-muscle/fibroblast-like populations sometimes hard to separate?"
    ],
    "prereqs": [
      "f1",
      "f7"
    ]
  },
  "5": {
    "bigIdea": "A “molecular circuit” is a causal-story hypothesis spanning stimulus, signaling, regulation, molecular outputs, cell behavior, and tissue phenotype. Multi-omics supplies evidence at different points in that chain.",
    "sections": [
      {
        "title": "Separate layers",
        "body": "Input can be mechanical stress, ischemia, hypoxia, or cytokines. Signal transduction uses receptors, kinases, calcium, and other intermediates. Regulation involves TFs and chromatin. RNA, proteins, metabolites, and cell behavior are downstream observables."
      },
      {
        "title": "Match assays to arrows",
        "body": "RNA-seq supports transcript changes; ATAC supports accessibility changes; proteomics supports protein abundance; phosphoproteomics can support signaling activity; metabolomics supports biochemical state. No single layer measures the entire circuit."
      },
      {
        "title": "Use causal language carefully",
        "body": "Cross-sectional multi-omics can produce a coherent mechanism hypothesis, but temporal ordering, perturbation, or direct binding/interaction evidence is usually needed for strong causal claims."
      }
    ],
    "worked": {
      "title": "Fibrosis circuit evidence map",
      "steps": [
        "Pressure overload: experimental perturbation.",
        "ATAC peaks open near ECM-regulatory regions: accessibility evidence.",
        "Fibrosis-associated TF motif/activity rises: regulatory hypothesis.",
        "Collagen RNA rises in fibroblasts: transcript evidence.",
        "Collagen protein rises: protein evidence.",
        "Tissue stiffens: phenotype evidence."
      ]
    },
    "handsOn": [
      "Take one disease pathway and label every arrow as directly measured, inferred, or unmeasured.",
      "Choose the next experiment that would most strongly challenge the proposed circuit."
    ],
    "pitfalls": [
      "Turning correlation into causation.",
      "Using “pathway activated” when only one gene changed.",
      "Ignoring that different cell types may occupy different circuit positions."
    ],
    "checks": [
      "Which omics layer supports each step of a proposed circuit?",
      "What evidence would make an inferred arrow more causal?"
    ],
    "prereqs": [
      "f4",
      "f5"
    ]
  },
  "6": {
    "bigIdea": "Omics data are high-dimensional measurements that usually become a feature-by-observation matrix plus metadata. The key question is always: what does one number in this matrix physically represent?",
    "sections": [
      {
        "title": "Identify the feature axis",
        "body": "Features can be genes, transcripts, ATAC peaks, proteins, metabolites, or other measured entities. Their identifiers and measurement scale determine valid downstream operations."
      },
      {
        "title": "Identify the observation axis",
        "body": "Observations can be biological samples, cells, nuclei, or spatial spots. Statistical replication is often defined at a higher level than the number of matrix columns/rows."
      },
      {
        "title": "Track processing state",
        "body": "Raw counts, normalized values, transformed values, model residuals, and scores are different representations. Keep them distinct and document which downstream method expects which input."
      }
    ],
    "worked": {
      "title": "Read a matrix cell",
      "steps": [
        "Bulk RNA count matrix: value 900 at row Nppa, column TAC_1 = 900 assigned fragments/count units for Nppa in sample TAC_1 before normalization.",
        "Single-cell UMI matrix: value 3 at cell C1, gene GeneX = three deduplicated captured molecules assigned to GeneX for C1 under the pipeline.",
        "ATAC matrix: value 5 at peak P1, cell C1 = five fragments/counts overlapping that accessible region for that cell."
      ]
    },
    "handsOn": [
      "For RNA, ATAC, protein, and metabolite matrices, state feature axis, observation axis, and typical units.",
      "Open practice/bulk_counts.csv and explain one value in plain language."
    ],
    "pitfalls": [
      "Comparing values without knowing the scale.",
      "Forgetting metadata.",
      "Assuming every column is an independent biological replicate."
    ],
    "checks": [
      "What does one number mean in each omics matrix?",
      "Why must raw/normalized/transformed representations be tracked separately?"
    ],
    "prereqs": [
      "f10"
    ]
  },
  "7": {
    "bigIdea": "Bulk RNA-seq measures aggregate RNA abundance across the cells in each sample. A defensible workflow requires read QC, quantification, sample metadata, normalization/modeling, biological replication, differential expression, and pathway-level interpretation.",
    "sections": [
      {
        "title": "From reads to counts",
        "body": "FASTQ reads are checked, aligned or pseudoaligned, assigned to genes/transcripts, and summarized into counts. Reference genome, annotation, strandedness, and library design are part of the method."
      },
      {
        "title": "Normalization handles library/composition differences",
        "body": "A sample with more sequenced fragments tends to have more counts overall. Modern DE tools estimate size/normalization factors and model counts rather than comparing raw counts directly."
      },
      {
        "title": "Differential expression is a model-based comparison",
        "body": "DESeq2-style analyses estimate condition effects while accounting for mean-variance relationships and design variables. Interpret log2 fold change with adjusted p-value and biological context."
      },
      {
        "title": "Bulk tissue mixes composition and regulation",
        "body": "A gene can increase because the expressing cell type is more abundant, because cells upregulate it, or both. Deconvolution or single-cell data can help disentangle these possibilities."
      }
    ],
    "worked": {
      "title": "TAC versus sham mini-analysis",
      "steps": [
        "Counts: Nppa 20/18 in sham and 900/850 in TAC → strong stress-associated increase.",
        "Col1a1 100/120 → 2000/2400 → fibrosis/composition signal.",
        "Myh6 5000/5200 → 3000/2800 → contractile remodeling candidate.",
        "Before claiming mechanism, inspect replicate count, sample QC, metadata, effect sizes, and whether tissue composition changed."
      ]
    },
    "handsOn": [
      "Use practice/bulk_counts.csv + bulk_metadata.csv to identify sample groups.",
      "Calculate simple library totals and explain why raw-count ratios can mislead.",
      "Sketch an MA plot: x=mean abundance, y=log2FC."
    ],
    "pitfalls": [
      "Treating technical reads as replicates.",
      "Ranking only by p-value.",
      "Using TPM/normalized expression in a count-based DE method that expects raw counts.",
      "Ignoring composition in tissue bulk data."
    ],
    "checks": [
      "Why can’t raw counts be compared naively across samples?",
      "What is the difference between statistical significance and effect size?",
      "What can bulk RNA-seq not easily distinguish?"
    ],
    "prereqs": [
      "f6",
      "f8",
      "f9",
      "f10"
    ]
  },
  "8": {
    "bigIdea": "scRNA-seq replaces one tissue-average profile with thousands of per-cell profiles, enabling cell-type, cell-state, composition, and within-cell-type questions—but introduces sparsity, nested sampling, and QC challenges.",
    "sections": [
      {
        "title": "Droplet logic",
        "body": "Cells are partitioned, RNA molecules receive a cell barcode and UMI, libraries are sequenced, and reads are assigned back to cell-feature pairs. The resulting matrix is sparse because only a subset of transcripts is captured from each cell."
      },
      {
        "title": "New questions become possible",
        "body": "You can ask which cell types are present, whether disease changes their abundance, which states exist within a type, and what genes change within a specific cell type."
      },
      {
        "title": "Cells are observations, samples are replicates",
        "body": "The matrix may contain 50,000 cells, but if those cells came from six mice, the independent disease comparison is still driven by six biological samples. This is foundational for differential analysis."
      }
    ],
    "worked": {
      "title": "Four-cell toy matrix",
      "steps": [
        "Cell 1 expresses cardiomyocyte/stress gene Nppa.",
        "Cell 2 expresses fibroblast ECM gene Col1a1.",
        "Cell 3 expresses endothelial Pecam1.",
        "Cell 4 expresses immune Ptprc.",
        "This toy makes cell identities obvious; real cells require marker sets, QC, and context."
      ]
    },
    "handsOn": [
      "Inspect the matrix.mtx/barcodes/features file roles from the PDF.",
      "Use the site’s AnnData and QC labs after this chapter.",
      "Write three questions single-cell can answer that bulk cannot answer cleanly."
    ],
    "pitfalls": [
      "Assuming zeros mean true absence.",
      "Treating every cell as an independent replicate.",
      "Annotating from a single marker.",
      "Reading UMAP distance as quantitative biological distance."
    ],
    "checks": [
      "What does a UMI count represent?",
      "What does scRNA-seq add beyond bulk?",
      "Why are cells nested within samples?"
    ],
    "prereqs": [
      "f1",
      "f6",
      "f8",
      "f10"
    ]
  },
  "9": {
    "bigIdea": "snRNA-seq measures nuclear RNA and is often preferable for adult heart or frozen tissue. It is not merely a cheaper substitute for scRNA-seq; it samples a different cellular compartment.",
    "sections": [
      {
        "title": "Why nuclei help in heart",
        "body": "Adult cardiomyocytes are large, fragile, and difficult to dissociate intact. Nuclei can be isolated from frozen tissue and can better represent cell types that are under-recovered by whole-cell dissociation."
      },
      {
        "title": "The RNA composition differs",
        "body": "Nuclear libraries contain more unspliced/intronic RNA and less cytoplasmic RNA. Gene detection and relative expression can therefore differ systematically from whole-cell data."
      },
      {
        "title": "Comparison requires technology awareness",
        "body": "When integrating scRNA and snRNA datasets, technology can be a major source of variation. Validate cell-type mapping, marker behavior, and disease signal rather than forcing perfect overlap."
      }
    ],
    "worked": {
      "title": "Technology-aware interpretation",
      "steps": [
        "A cytoplasmic structural transcript is lower in nuclei than whole cells.",
        "That does not automatically mean the biological cell state is lower; compartment sampling differs.",
        "A cardiomyocyte population is more abundant in snRNA data because nuclei were recovered more efficiently.",
        "Composition differences may therefore be technical as well as biological."
      ]
    },
    "handsOn": [
      "Make a two-column scRNA versus snRNA comparison table.",
      "For an adult frozen heart sample, justify why snRNA might be selected.",
      "List three checks before integrating scRNA and snRNA atlases."
    ],
    "pitfalls": [
      "Treating nucleus and whole-cell measurements as identical.",
      "Calling technology-driven composition shifts disease effects.",
      "Using marker expectations without considering nuclear enrichment/depletion."
    ],
    "checks": [
      "Why is snRNA common in adult heart?",
      "What RNA differences should you expect relative to scRNA?"
    ],
    "prereqs": [
      "f3",
      "f11"
    ]
  },
  "10": {
    "bigIdea": "ATAC-seq converts chromatin accessibility into genomic fragments and peaks. Interpretation moves from “where is DNA accessible?” to hypotheses about regulatory elements, TF programs, and target genes.",
    "sections": [
      {
        "title": "From fragments to peaks",
        "body": "Reads are aligned to a reference genome, low-quality/duplicate/mitochondrial reads are handled, and enriched accessible regions are called as peaks. QC includes fragment-size patterns, TSS enrichment, and reproducibility depending on assay."
      },
      {
        "title": "Peaks are coordinates",
        "body": "A peak is a genomic interval, not a gene. To connect it to transcription you may annotate nearby promoters, infer enhancer links, examine motifs, or use paired RNA+ATAC information."
      },
      {
        "title": "Differential accessibility adds condition context",
        "body": "A fibroblast peak that opens in TAC may support activation of a regulatory program. The strongest interpretation combines accessibility, TF evidence, target expression, and biological plausibility."
      }
    ],
    "worked": {
      "title": "From open peak to hypothesis",
      "steps": [
        "Peak near ECM locus opens in TAC fibroblasts.",
        "Peak contains a motif for a fibrosis-associated TF family.",
        "TF activity/expression and ECM target RNA increase.",
        "Hypothesis: the regulatory program contributes to fibroblast activation.",
        "Perturbation or stronger peak-gene linkage is required for causal certainty."
      ]
    },
    "handsOn": [
      "Open practice/atac_peaks.tsv and identify genomic interval columns.",
      "For three peaks, write the metadata you need before comparing them across datasets.",
      "Create an evidence ladder from peak → motif → TF → target gene."
    ],
    "pitfalls": [
      "Calling every peak an enhancer.",
      "Assigning every peak to the nearest gene as fact.",
      "Mixing genome builds.",
      "Ignoring cell type when interpreting differential accessibility."
    ],
    "checks": [
      "What does ATAC directly measure?",
      "Why is a peak not the same as a gene?",
      "What evidence strengthens a peak-to-gene claim?"
    ],
    "prereqs": [
      "f5",
      "f6",
      "f7"
    ]
  },
  "11": {
    "bigIdea": "Proteomics measures proteins or peptides, bringing analysis closer to functional molecular abundance than RNA alone but introducing peptide inference, missingness, dynamic range, and post-translational complexity.",
    "sections": [
      {
        "title": "Mass spectrometry observes peptides",
        "body": "Proteins are commonly digested into peptides, separated by liquid chromatography, ionized, and measured by mass spectrometry. Software identifies peptide spectra and infers proteins."
      },
      {
        "title": "Quantification has several strategies",
        "body": "Label-free intensity and multiplexed tags such as TMT produce different quantitative workflows. Intensities are not RNA counts and require modality-appropriate normalization and missing-value reasoning."
      },
      {
        "title": "Protein and RNA can disagree",
        "body": "Translation, secretion, degradation, compartmentalization, and post-translational modification break the simple RNA=protein assumption. Discordance can reveal regulation rather than error."
      }
    ],
    "worked": {
      "title": "ECM example",
      "steps": [
        "Fibroblast collagen RNA increases.",
        "Proteomics independently detects increased collagen/ECM proteins.",
        "Agreement strengthens the remodeling interpretation.",
        "If RNA rises but protein does not, consider timing, translation, degradation, secretion, and assay coverage."
      ]
    },
    "handsOn": [
      "Create a table of reasons RNA and protein may disagree.",
      "Classify missing proteomics values as potentially below detection, absent, or technical.",
      "Explain why phosphoproteomics can show pathway activation without transcript change."
    ],
    "pitfalls": [
      "Replacing all missing values with zero blindly.",
      "Assuming protein intensity is directly comparable across every workflow.",
      "Equating protein abundance with activity."
    ],
    "checks": [
      "What does proteomics add beyond RNA?",
      "Why are peptides measured even when the biological conclusion is at protein level?"
    ],
    "prereqs": [
      "f4",
      "f11"
    ]
  },
  "12": {
    "bigIdea": "Metabolomics measures small molecules that reflect biochemical state. Because metabolites change rapidly and depend strongly on sampling and handling, design and pre-analytical control are central to interpretation.",
    "sections": [
      {
        "title": "Metabolites are pathway intermediates and products",
        "body": "Glucose, lactate, amino acids, lipids, acylcarnitines, TCA intermediates, and nucleotides can reveal shifts in energy use, redox state, and biosynthesis."
      },
      {
        "title": "Targeted versus untargeted",
        "body": "Targeted assays quantify a defined panel with stronger identification/quantification. Untargeted assays detect many features for discovery, but annotation can be ambiguous."
      },
      {
        "title": "Context is unusually important",
        "body": "Diet, fasting, ischemic time, tissue handling, extraction, temperature, and timing can alter metabolite levels quickly. A metabolomics result needs stronger attention to sample handling than a beginner may expect."
      }
    ],
    "worked": {
      "title": "Pressure-overload metabolism",
      "steps": [
        "Healthy adult cardiomyocytes rely heavily on mitochondrial oxidative metabolism.",
        "Disease may shift substrate preference and mitochondrial function.",
        "A pattern of altered fatty-acid oxidation intermediates, glycolytic metabolites, and TCA intermediates can support metabolic remodeling.",
        "The exact causal interpretation depends on flux and sampling; abundance alone does not equal pathway flux."
      ]
    },
    "handsOn": [
      "Choose five cardiac metabolites and state what pathway they belong to.",
      "Explain targeted vs untargeted analysis to a non-specialist.",
      "List pre-analytical variables you would demand in metadata."
    ],
    "pitfalls": [
      "Interpreting metabolite abundance as metabolic flux.",
      "Ignoring fasting/timing/handling.",
      "Treating unknown untargeted features as confidently identified compounds."
    ],
    "checks": [
      "What is the main difference between targeted and untargeted metabolomics?",
      "Why is sample handling particularly important?"
    ],
    "prereqs": [
      "f11"
    ]
  },
  "13": {
    "bigIdea": "The shell is a reproducible way to inspect, organize, transform, and automate file-heavy analyses. You do not need to memorize hundreds of commands; you need a small composable toolkit.",
    "sections": [
      {
        "title": "Navigate safely",
        "body": "pwd, ls, cd, mkdir, cp, mv, and rm manipulate the filesystem. Learn absolute versus relative paths and use tab completion to reduce typing errors."
      },
      {
        "title": "Inspect before processing",
        "body": "head, tail, less, wc, file, du, and grep help answer basic questions: is this file text, how large is it, does it have a header, how many rows, and does it contain the expected identifier?"
      },
      {
        "title": "Compose with pipes",
        "body": "A pipe sends one command’s output to another. Small commands can be combined into transparent data checks that are easy to record in scripts."
      }
    ],
    "worked": {
      "title": "Count matching genes",
      "steps": [
        "head genes.tsv → inspect columns.",
        "grep -i \"collagen\" annotation.tsv → find candidate rows.",
        "wc -l file.tsv → count lines.",
        "grep \"Col\" genes.tsv | wc -l → count matching rows through a pipe."
      ]
    },
    "handsOn": [
      "In a terminal, create a practice folder and a text file.",
      "Use head/tail/wc/grep on a TSV.",
      "Write the commands into scripts/first_shell.sh and rerun them."
    ],
    "pitfalls": [
      "Using rm carelessly.",
      "Running heavy jobs on an HPC login node.",
      "Copying commands without understanding paths."
    ],
    "checks": [
      "What does a pipe do?",
      "Why inspect a file before loading it into a large analysis?"
    ],
    "code": "pwd\nls -lah\nhead -n 5 file.tsv\nwc -l file.tsv\ngrep -i \"col1a1\" file.tsv"
  },
  "14": {
    "bigIdea": "Git records project history so code and analysis decisions can be reviewed, reverted, and shared. A commit should represent a meaningful, reproducible change—not a backup dump.",
    "sections": [
      {
        "title": "The core cycle",
        "body": "git status shows changes; git add stages selected changes; git commit creates a checkpoint; git push sends commits to a remote repository."
      },
      {
        "title": "Commit source, not secrets or huge data",
        "body": "Scripts, notebooks, README, small metadata/configuration, and environment files belong in Git. Raw FASTQ/BAM files, credentials, private patient data, and generated caches usually do not."
      },
      {
        "title": "History should tell a story",
        "body": "Good commit messages describe the action and purpose: “Add fibroblast pseudobulk DE workflow,” not “update.” Small coherent commits make debugging and review easier."
      }
    ],
    "worked": {
      "title": "A reproducible change",
      "steps": [
        "Modify qc.py to add a mitochondrial diagnostic plot.",
        "git diff to inspect the change.",
        "git add qc.py.",
        "git commit -m \"Add mitochondrial QC diagnostic\".",
        "Push only after confirming no sensitive files were staged."
      ]
    },
    "handsOn": [
      "Initialize a Git repo in your learning project.",
      "Create .gitignore for raw data, .env, BAM/FASTQ, caches.",
      "Make three meaningful commits."
    ],
    "pitfalls": [
      "Committing tokens or patient data.",
      "One giant commit for weeks of work.",
      "Using Git as storage for multi-gigabyte raw data."
    ],
    "checks": [
      "What is the difference between add, commit, and push?",
      "What belongs in .gitignore for an omics project?"
    ],
    "prereqs": [
      "f12"
    ],
    "code": "git status\ngit diff\ngit add scripts/qc.py\ngit commit -m \"Add QC summary\"\ngit push"
  },
  "15": {
    "bigIdea": "Conda/Mamba environments isolate software dependencies so one project can use a known set of Python/R packages without destabilizing another project.",
    "sections": [
      {
        "title": "Environment mental model",
        "body": "An environment is a named collection of packages and compatible dependencies. Activating it changes which executables and libraries your shell uses."
      },
      {
        "title": "Mamba solves the same environment problem faster",
        "body": "Mamba is Conda-compatible but often resolves dependencies more quickly. Channels such as conda-forge and bioconda distribute scientific software."
      },
      {
        "title": "Reproducibility needs a recorded environment",
        "body": "Exporting environment.yml captures a specification, though exact byte-for-byte reproducibility may require lock files or containers. Record major package versions and platform assumptions."
      }
    ],
    "worked": {
      "title": "Create a single-cell environment",
      "steps": [
        "mamba create -n singlecell python=3.11",
        "mamba activate singlecell",
        "install scanpy/anndata/pandas/matplotlib/jupyterlab",
        "export environment.yml",
        "recreate it later on a clean machine."
      ]
    },
    "handsOn": [
      "Create a tiny Python environment if Mamba/Conda is available.",
      "Run python --version and record it.",
      "Export the environment and commit only the YAML, not package caches."
    ],
    "pitfalls": [
      "Installing everything into base.",
      "Assuming environment export is identical across operating systems.",
      "Mixing pip/conda packages carelessly without recording versions."
    ],
    "checks": [
      "Why use environments?",
      "How is an environment different from a container?"
    ],
    "prereqs": [
      "f12"
    ],
    "code": "mamba create -n omics python=3.11\nmamba activate omics\nmamba install -c conda-forge pandas jupyterlab\nmamba env export > environments/omics.yml"
  },
  "16": {
    "bigIdea": "Python and R are both first-class languages in bioinformatics. Learn data reasoning first; use Python as your primary general language while gaining enough R literacy to use Bioconductor, DESeq2, Seurat, and publication-oriented workflows.",
    "sections": [
      {
        "title": "Objects and transformations matter more than syntax",
        "body": "Ask: what object do I have, what operation do I need, and what object should result? This mental model transfers between pandas, Scanpy, tidyverse, Seurat, and Bioconductor."
      },
      {
        "title": "Python ecosystem",
        "body": "pandas handles tables; NumPy handles arrays; Scanpy/AnnData handle single-cell; scvi-tools handles probabilistic single-cell models; Jupyter supports interactive exploration."
      },
      {
        "title": "R ecosystem",
        "body": "R excels in statistical modeling and visualization; Bioconductor provides genomics infrastructure; DESeq2 and Seurat are widely used. You can read and modify R before becoming equally fluent in it."
      }
    ],
    "worked": {
      "title": "Same operation, two languages",
      "steps": [
        "Read counts.csv.",
        "Inspect first rows.",
        "Filter samples/genes.",
        "Calculate a summary.",
        "Plot/save results.",
        "The concepts are the same even though syntax differs."
      ]
    },
    "handsOn": [
      "Load practice/bulk_counts.csv in Python pandas.",
      "Print shape, columns, and first five rows.",
      "If R is available, repeat with read.csv/readr and compare the mental model."
    ],
    "pitfalls": [
      "Language tribalism.",
      "Memorizing syntax without understanding data objects.",
      "Doing manual spreadsheet edits that cannot be reproduced."
    ],
    "checks": [
      "What is the shared data-analysis loop across R and Python?",
      "Why is Python-first plus R literacy a pragmatic path?"
    ],
    "prereqs": [
      "f10"
    ],
    "code": "# Python\nimport pandas as pd\ndf = pd.read_csv(\"practice/bulk_counts.csv\")\nprint(df.shape)\nprint(df.head())\n\n# R\ndf <- read.csv(\"practice/bulk_counts.csv\")\ndim(df)\nhead(df)"
  },
  "17": {
    "bigIdea": "Nextflow expresses a multi-step analysis as a reproducible dataflow workflow. It becomes valuable when the same steps must run across many samples, machines, or compute environments.",
    "sections": [
      {
        "title": "A workflow is a dependency graph",
        "body": "Processes consume declared inputs and produce declared outputs. Nextflow schedules processes when inputs are available and can run tasks in parallel."
      },
      {
        "title": "Execution is separated from analysis logic",
        "body": "The same workflow can run locally, on HPC, or cloud by changing configuration/executor profiles rather than rewriting every command."
      },
      {
        "title": "Resumability and provenance matter",
        "body": "Cached completed tasks can be resumed after failure, and workflow reports help record what ran. This is safer than manually rerunning an undocumented list of commands."
      }
    ],
    "worked": {
      "title": "FASTQ to counts as a workflow",
      "steps": [
        "FASTQC process reads raw FASTQ.",
        "Align/quantify process consumes FASTQ/reference.",
        "Summarization produces a count matrix.",
        "MultiQC/report process aggregates QC.",
        "Changing one upstream input reruns only affected dependencies when caching allows."
      ]
    },
    "handsOn": [
      "Draw a DAG for FASTQ→QC→alignment→counts→report.",
      "Identify which steps can run per sample in parallel.",
      "Run a tiny official Nextflow hello-world example when ready."
    ],
    "pitfalls": [
      "Writing advanced Nextflow before understanding the underlying commands.",
      "Hard-coding machine-specific paths.",
      "Ignoring workflow version/config provenance."
    ],
    "checks": [
      "What is a process?",
      "Why can Nextflow improve portability and restartability?"
    ],
    "prereqs": [
      "f12"
    ]
  },
  "18": {
    "bigIdea": "nf-core provides community-developed Nextflow pipelines with standardized inputs, testing, documentation, containers, and reporting. For beginners, running and understanding a good pipeline is more valuable than reinventing one.",
    "sections": [
      {
        "title": "Pipelines encode community practice",
        "body": "nf-core/rnaseq, atacseq, scrnaseq and others package many processing steps into versioned workflows. They expose parameters while standardizing defaults and outputs."
      },
      {
        "title": "Samplesheets are interfaces between metadata and files",
        "body": "The samplesheet tells the pipeline which FASTQs belong to which sample and stores key per-sample options. A malformed samplesheet can invalidate the run before biology is analyzed."
      },
      {
        "title": "Pin versions",
        "body": "Use a specific pipeline release for reproducibility and record the exact command, profile, genome/reference, and configuration. “I ran nf-core/rnaseq” is not sufficient provenance."
      }
    ],
    "worked": {
      "title": "Read an nf-core command",
      "steps": [
        "nextflow run nf-core/rnaseq = choose pipeline.",
        "--input samplesheet.csv = define samples/files.",
        "--outdir results = output location.",
        "--genome GRCh38 = reference preset.",
        "-profile docker = software/container execution profile."
      ]
    },
    "handsOn": [
      "Create a two-sample mock samplesheet.",
      "For every column, write what error would happen if it were wrong.",
      "Read a pipeline output directory and classify QC vs primary results."
    ],
    "pitfalls": [
      "Using latest/unpinned versions without recording them.",
      "Supplying incorrect strandedness/sample pairing.",
      "Treating pipeline success as proof the biological design is valid."
    ],
    "checks": [
      "What does nf-core add beyond raw Nextflow?",
      "Why is the samplesheet scientifically important?"
    ],
    "prereqs": [
      "f8",
      "f12"
    ]
  },
  "19": {
    "bigIdea": "Containers package applications and their operating-system-level dependencies into portable images. They reduce “works on my machine” problems and are especially useful for pipelines and HPC.",
    "sections": [
      {
        "title": "Container versus environment",
        "body": "Conda environments manage language/system packages inside the host OS. Containers bundle a more complete filesystem/software context. They solve overlapping but not identical reproducibility problems."
      },
      {
        "title": "Docker and Apptainer have different operational niches",
        "body": "Docker is common on local/cloud systems but often requires privileges unsuitable for shared HPC. Apptainer/Singularity is designed for HPC-friendly execution and can consume Docker images."
      },
      {
        "title": "Images should be versioned",
        "body": "A container tag or immutable digest identifies the software image. Reproducibility improves when workflow versions and image versions are recorded together."
      }
    ],
    "worked": {
      "title": "Portable tool execution",
      "steps": [
        "A pipeline needs STAR, samtools, R, and DESeq2.",
        "Instead of manually installing them on every cluster node, use a prebuilt image.",
        "The workflow launches the image for the task.",
        "Input/output files are mounted into the container."
      ]
    },
    "handsOn": [
      "Explain to yourself what a container does and does not contain.",
      "Compare mamba environment.yml with a Docker/Apptainer image conceptually."
    ],
    "pitfalls": [
      "Assuming containers include your private data by default.",
      "Using mutable latest tags without provenance.",
      "Trying Docker on an HPC where policy requires Apptainer."
    ],
    "checks": [
      "What is the main reproducibility benefit of containers?",
      "Why is Apptainer common on HPC?"
    ],
    "prereqs": [
      "f12"
    ]
  },
  "20": {
    "bigIdea": "HPC clusters separate login/orchestration from compute. Schedulers allocate CPU, memory, time, and GPUs so large omics jobs can run safely alongside other users.",
    "sections": [
      {
        "title": "Login node versus compute node",
        "body": "Use login nodes for editing, file management, and job submission. Heavy processing should run on allocated compute nodes."
      },
      {
        "title": "Schedulers manage resources",
        "body": "Slurm/PBS/LSF/SGE queue jobs and allocate requested resources. A job script declares time, memory, CPUs, logs, and commands."
      },
      {
        "title": "Resource requests are estimates",
        "body": "Too little memory causes failures; wildly excessive requests can delay scheduling and waste shared capacity. Use pipeline reports and prior runs to improve estimates."
      }
    ],
    "worked": {
      "title": "Read a Slurm script",
      "steps": [
        "#SBATCH --time=04:00:00 = wall-time limit.",
        "--cpus-per-task=8 = CPU allocation.",
        "--mem=32G = memory allocation.",
        "--output=logs/... = capture stdout/stderr.",
        "The analysis command runs only once resources are allocated."
      ]
    },
    "handsOn": [
      "Write a job script for a toy Python analysis.",
      "Explain what would happen if memory is exceeded.",
      "Use squeue/sacct concepts to inspect status and resources."
    ],
    "pitfalls": [
      "Running heavy jobs on login nodes.",
      "Requesting GPUs for software that cannot use them.",
      "Forgetting to capture logs."
    ],
    "checks": [
      "What does a scheduler do?",
      "Which resources must you estimate for an omics job?"
    ],
    "code": "\n#!/bin/bash\n#SBATCH --job-name=omics_qc\n#SBATCH --time=01:00:00\n#SBATCH --cpus-per-task=4\n#SBATCH --mem=8G\n#SBATCH --output=logs/qc_%j.out\n\npython scripts/qc.py\n"
  },
  "21": {
    "bigIdea": "The single-cell workflow is a sequence of model decisions that turns a noisy sparse matrix into statements about cell identities, states, condition effects, and pathways.",
    "sections": [
      {
        "title": "Think in transformations",
        "body": "Load → QC/filter → normalization/feature selection → dimensionality reduction → neighbors/clustering → annotation → sample-aware differential analysis → pathway interpretation."
      },
      {
        "title": "Every step changes an object or interpretation",
        "body": "QC changes which cells remain; normalization changes representation; PCA changes feature space; neighbors define local relationships; clustering creates groups; annotation adds biological labels."
      },
      {
        "title": "Do not optimize for pretty UMAP",
        "body": "A visually clean embedding is not the goal. The goal is to preserve credible biology, diagnose technical artifacts, and support sample-aware inference."
      }
    ],
    "worked": {
      "title": "Map outputs to questions",
      "steps": [
        "QC: are these barcodes credible cells/nuclei?",
        "Clustering: which expression neighborhoods exist?",
        "Annotation: what biological identities/states do groups represent?",
        "Pseudobulk DE: within a cell type, what changes by condition across samples?",
        "Pathway analysis: what programs summarize those changes?"
      ]
    },
    "handsOn": [
      "Write one biological question for each workflow step.",
      "For each step, state what could go wrong if performed blindly."
    ],
    "pitfalls": [
      "Treating the workflow as fixed recipe.",
      "Choosing parameters to obtain desired clusters.",
      "Using UMAP separation as statistical evidence."
    ],
    "checks": [
      "What is the real output of a single-cell analysis?",
      "Why should every step be tied to a biological/statistical question?"
    ],
    "prereqs": [
      "f8",
      "f10",
      "f11"
    ]
  },
  "22": {
    "bigIdea": "AnnData is the central Python data structure for single-cell work: a cell-by-gene matrix plus synchronized cell metadata, gene metadata, alternative layers, embeddings, graphs, and analysis results.",
    "sections": [
      {
        "title": "X, obs, var",
        "body": "X is the main cells×genes matrix; obs is cell metadata; var is gene metadata. Their dimensions must align: rows of X correspond to obs and columns to var."
      },
      {
        "title": "layers and raw representations",
        "body": "layers can keep counts, normalized expression, or other matrices. Do not assume X always contains raw counts. Track representations explicitly."
      },
      {
        "title": "obsm, obsp, uns",
        "body": "obsm stores multi-dimensional per-cell arrays such as PCA/UMAP coordinates; obsp stores pairwise graphs; uns stores unstructured analysis settings/results. h5ad serializes this object to disk."
      }
    ],
    "worked": {
      "title": "Follow one analysis through AnnData",
      "steps": [
        "Load counts into X/layers[counts].",
        "QC metrics are added to obs.",
        "Highly variable status is added to var.",
        "PCA coordinates go to obsm.",
        "Neighbor graph goes to obsp/uns.",
        "Cluster labels and cell types go to obs."
      ]
    },
    "handsOn": [
      "Use Interactive Lab 5.",
      "Write a table of AnnData compartments and what belongs in each.",
      "When using a tutorial, note every line that mutates adata and where the result is stored."
    ],
    "pitfalls": [
      "Running DE on the wrong layer.",
      "Losing sample identity from obs.",
      "Converting sparse X to dense unnecessarily."
    ],
    "checks": [
      "What is the dimensional relationship among X, obs, and var?",
      "Where would UMAP coordinates and cell type labels live?"
    ],
    "prereqs": [
      "f10"
    ]
  },
  "23": {
    "bigIdea": "Single-cell QC aims to distinguish credible cells/nuclei from empty droplets, damaged cells, doublets, ambient contamination, and other artifacts without deleting valid tissue-specific biology.",
    "sections": [
      {
        "title": "Core per-cell metrics",
        "body": "Total counts, genes detected, mitochondrial fraction, ribosomal fraction, and doublet scores provide complementary views. Inspect distributions per sample rather than applying universal thresholds."
      },
      {
        "title": "Low and high extremes have multiple explanations",
        "body": "Low genes/counts may indicate empty/damaged droplets; extremely high values may indicate doublets—but large RNA-rich cell types can also be genuine."
      },
      {
        "title": "Heart-specific caution",
        "body": "Cardiomyocytes have high mitochondrial content and unusual size/RNA characteristics. PBMC rules should not be copied blindly to heart tissue."
      }
    ],
    "worked": {
      "title": "QC as hypothesis testing",
      "steps": [
        "Cell has 150 genes and low counts → likely low-quality/empty.",
        "Cell has 8,000 genes and markers from fibroblast + leukocyte lineages → possible doublet.",
        "Cell has high mitochondrial fraction but strong cardiomyocyte markers → could be genuine cardiomyocyte biology or stress; inspect context."
      ]
    },
    "handsOn": [
      "Use Interactive Lab 4 with strict and lenient thresholds.",
      "Plot/describe QC distributions by sample rather than only globally.",
      "Document a threshold rationale in notes."
    ],
    "pitfalls": [
      "Universal hard thresholds.",
      "Filtering before checking sample-specific distributions.",
      "Removing rare populations because they look unusual."
    ],
    "checks": [
      "Why is filtering a biological decision?",
      "What evidence suggests a doublet?"
    ],
    "prereqs": [
      "f11"
    ]
  },
  "24": {
    "bigIdea": "Normalization reduces technical differences in library/capture size so cells can be compared on a more useful scale. It does not create “true expression” and different downstream methods can require different representations.",
    "sections": [
      {
        "title": "Library-size normalization",
        "body": "A common simple approach scales each cell to a fixed total such as 10,000 counts and then applies log1p. This is convenient for visualization and many classical workflows."
      },
      {
        "title": "Counts may still be needed",
        "body": "Count-based models and some probabilistic methods expect raw counts. Preserve counts in a layer rather than overwriting the only copy."
      },
      {
        "title": "Normalization assumptions can fail",
        "body": "Global scaling assumes most of the observed total is a technical depth effect. Strong composition/program shifts can challenge that assumption; specialized methods exist for difficult settings."
      }
    ],
    "worked": {
      "title": "Two cells, same proportion",
      "steps": [
        "Cell A: GeneX=100 of 5,000 total = 2%.",
        "Cell B: GeneX=400 of 20,000 total = 2%.",
        "Raw counts differ 4× but relative abundance is the same.",
        "Library-size normalization makes this relationship visible, while still not correcting every source of bias."
      ]
    },
    "handsOn": [
      "Use Interactive Lab 3.",
      "For a Scanpy workflow, specify where raw counts will be preserved before normalization.",
      "Explain why normalized/log values should not automatically replace raw counts for every method."
    ],
    "pitfalls": [
      "Destroying raw counts.",
      "Calling normalization “batch correction.”",
      "Assuming one normalization is optimal for every model."
    ],
    "checks": [
      "What technical difference does normalize_total target?",
      "Why preserve raw counts?"
    ],
    "prereqs": [
      "f9",
      "f10"
    ]
  },
  "25": {
    "bigIdea": "Highly variable genes focus downstream structure learning on genes that carry informative cell-to-cell variation rather than thousands of near-constant or uninformative features.",
    "sections": [
      {
        "title": "Feature selection is not biological importance ranking",
        "body": "A housekeeping gene may be biologically essential yet unhelpful for distinguishing cells. HVG selection asks which genes are informative for variation in this dataset."
      },
      {
        "title": "Mean-variance relationship matters",
        "body": "Highly expressed genes naturally show different variance behavior than low-expression genes, so HVG methods compare variability relative to expected mean-dependent trends."
      },
      {
        "title": "HVGs usually drive PCA/neighbors, not all downstream biology",
        "body": "You can compute PCA on HVGs while retaining all genes for marker inspection and many differential analyses. Do not discard non-HVG genes from the dataset entirely."
      }
    ],
    "worked": {
      "title": "Informative versus important",
      "steps": [
        "ACTB is expressed in almost all cells at similar levels → biologically important, low clustering information.",
        "COL1A1 varies strongly because fibroblasts express it → useful for separating populations.",
        "A rare disease gene might not become an HVG but can still be tested later."
      ]
    },
    "handsOn": [
      "Classify 10 genes as likely housekeeping, lineage marker, state marker, or unknown.",
      "Explain why “not HVG” does not mean “not important.”"
    ],
    "pitfalls": [
      "Using HVGs as the only genes allowed in DE.",
      "Assuming every HVG is a marker.",
      "Selecting HVGs before considering batch-aware methods when needed."
    ],
    "checks": [
      "What problem does HVG selection solve?",
      "Why are HVGs not equivalent to important genes?"
    ],
    "prereqs": [
      "f9"
    ]
  },
  "26": {
    "bigIdea": "PCA compresses correlated gene-expression variation into orthogonal components that summarize major axes of variation. In single-cell pipelines it provides a denoised lower-dimensional space for neighbor construction.",
    "sections": [
      {
        "title": "Components are weighted combinations of genes",
        "body": "Each principal component has loadings describing which genes contribute to that axis and scores describing where each cell lies along it."
      },
      {
        "title": "PCs can represent biology or artifact",
        "body": "A PC may capture cell type, activation, cell cycle, mitochondrial stress, sequencing depth, or batch. Inspect loadings and metadata associations."
      },
      {
        "title": "Choosing PCs is a modeling decision",
        "body": "Too few can omit biological structure; too many can introduce noise. Use explained variance, diagnostics, and downstream stability rather than a magic number."
      }
    ],
    "worked": {
      "title": "Interpret PC1",
      "steps": [
        "PC1 high-loading genes include COL1A1, COL3A1, DCN, LUM.",
        "Cells with high PC1 scores are mostly fibroblasts.",
        "Interpret PC1 as a fibroblast/ECM axis, not “the disease axis” unless condition association is separately demonstrated."
      ]
    },
    "handsOn": [
      "After any PCA, inspect top positive/negative loadings.",
      "Color PC scores by sample/condition/QC to look for technical axes.",
      "Explain why PCA comes before neighbors in the common workflow."
    ],
    "pitfalls": [
      "Assuming PC1 is always most biologically important.",
      "Ignoring QC/batch associations.",
      "Interpreting PCs without inspecting loadings."
    ],
    "checks": [
      "What are loadings and scores?",
      "Why can a PC be technical rather than biological?"
    ],
    "prereqs": [
      "f9",
      "f10"
    ]
  },
  "27": {
    "bigIdea": "UMAP is a nonlinear visualization of local structure in a chosen feature space. It is useful for exploration, annotation, and QC but is not a quantitative map of biological distance.",
    "sections": [
      {
        "title": "UMAP depends on upstream choices",
        "body": "The embedding usually comes from a neighbor graph built on selected PCs or latent dimensions. Feature selection, integration, number of neighbors, and random seed influence appearance."
      },
      {
        "title": "Axes have no direct biological units",
        "body": "UMAP1/UMAP2 are coordinates of the embedding. Rotating or reflecting a UMAP changes no biology. Large visual gaps should not be interpreted as measured physical or evolutionary distances."
      },
      {
        "title": "Coloring is diagnostic",
        "body": "Color by cell type, sample, condition, batch, library size, mitochondrial fraction, and marker expression. The same coordinates can reveal very different issues depending on metadata."
      }
    ],
    "worked": {
      "title": "Same UMAP, three stories",
      "steps": [
        "Color by cell type → clusters align with lineages.",
        "Color by batch → one cluster contains only batch 2, raising concern.",
        "Color by condition → disease cells enrich in a subregion, suggesting a state shift to test quantitatively.",
        "The plot suggests hypotheses; statistics and marker/pathway analysis provide evidence."
      ]
    },
    "handsOn": [
      "Use Interactive Lab 6.",
      "Write three valid and three invalid statements about a UMAP."
    ],
    "pitfalls": [
      "Calling UMAP distance a biological metric.",
      "Choosing parameters to maximize visual separation.",
      "Using UMAP alone to prove batch correction or differential abundance."
    ],
    "checks": [
      "What does UMAP show well?",
      "What should UMAP not be used to prove?"
    ],
    "prereqs": [
      "f9"
    ]
  },
  "28": {
    "bigIdea": "Clustering partitions a neighbor graph into groups of similar cells. A cluster is a computational grouping that must be interpreted; it can reflect cell type, state, batch, doublets, or a continuum split by the algorithm.",
    "sections": [
      {
        "title": "Neighbor graph first",
        "body": "Cells are connected to nearby cells in PCA/latent space. Leiden/Louvain-style algorithms find communities in this graph."
      },
      {
        "title": "Resolution controls granularity",
        "body": "Higher resolution tends to produce more clusters; lower resolution merges groups. There is no universally correct resolution independent of the biological question."
      },
      {
        "title": "Validate clusters",
        "body": "Inspect marker sets, sample representation, QC metrics, stability across reasonable parameters, and whether finer subclusters are biologically coherent."
      }
    ],
    "worked": {
      "title": "Fibroblast granularity",
      "steps": [
        "Low resolution: one fibroblast cluster.",
        "Higher resolution: resting-like, activated ECM-rich, and inflammatory fibroblast states.",
        "If the subclusters differ only by batch or mitochondrial stress, they may not represent meaningful biology."
      ]
    },
    "handsOn": [
      "Run/mentally vary resolution and predict what changes.",
      "For each candidate cluster, inspect markers, samples, and QC before naming it."
    ],
    "pitfalls": [
      "Equating cluster ID with cell type.",
      "Choosing resolution because it produces expected number of types.",
      "Ignoring continuous trajectories/states."
    ],
    "checks": [
      "What does resolution change?",
      "What evidence makes a cluster biologically credible?"
    ],
    "prereqs": [
      "f11"
    ]
  },
  "29": {
    "bigIdea": "Marker analysis identifies features enriched in one group relative to another. Markers help describe and annotate groups, but they answer a different question from disease differential expression within a cell type.",
    "sections": [
      {
        "title": "Define the contrast",
        "body": "Cluster marker: cluster A versus other cells. Disease DE: TAC fibroblasts versus sham fibroblasts across samples. The same statistical method can be used in different contrasts, but the biological meaning changes."
      },
      {
        "title": "Use marker sets",
        "body": "Cell identity should be supported by several coherent genes/pathways. One gene can be shared across types, induced by disease, or contaminated by ambient RNA."
      },
      {
        "title": "Beware circular annotation",
        "body": "If you choose clusters using a gene and then “validate” the cluster with the same gene, evidence is not independent. Use broader marker knowledge and references."
      }
    ],
    "worked": {
      "title": "Marker versus DE",
      "steps": [
        "COL1A1 high in fibroblast cluster versus all cells → supports fibroblast identity.",
        "COL1A1 higher in TAC fibroblasts versus sham fibroblasts → supports disease-associated ECM activation within fibroblasts.",
        "These are different comparisons and should not be conflated."
      ]
    },
    "handsOn": [
      "Write three marker contrasts and three condition-DE contrasts.",
      "For a cluster, choose a marker panel rather than one gene."
    ],
    "pitfalls": [
      "Calling markers disease genes.",
      "Using one marker as definitive annotation.",
      "Ignoring sample-level replication in condition DE."
    ],
    "checks": [
      "How does marker analysis differ from condition DE?",
      "Why use marker panels?"
    ],
    "prereqs": [
      "f4",
      "f8"
    ]
  },
  "30": {
    "bigIdea": "Cell-type annotation is evidence synthesis: marker panels, reference atlases, tissue biology, QC, sample distribution, and automated predictions are combined to assign labels with appropriate confidence.",
    "sections": [
      {
        "title": "Start broad, then refine",
        "body": "Broad labels such as cardiomyocyte, fibroblast, endothelial, myeloid, lymphoid, and mural cell are often more reliable than forcing fine subtypes immediately."
      },
      {
        "title": "Use positive and negative evidence",
        "body": "Look for expected marker sets and absence of contradictory lineage markers. Mixed incompatible programs can indicate doublets or contamination."
      },
      {
        "title": "Reference mapping is assistance, not truth",
        "body": "Automated tools can accelerate annotation but fail when disease creates novel states, species/technology differ, or the reference lacks a cell type."
      }
    ],
    "worked": {
      "title": "Annotate an ambiguous cluster",
      "steps": [
        "Top genes: RGS5, CSPG4, MCAM plus vascular genes → pericyte/mural evidence.",
        "Some COL1A1 signal also appears → could be shared mesenchymal program or ambient/mixed state.",
        "Check additional pericyte versus fibroblast markers, cluster location, sample distribution, doublet score, and reference mapping.",
        "Label conservatively if evidence remains ambiguous."
      ]
    },
    "handsOn": [
      "Create an annotation worksheet for five clusters: positive markers, contradictory markers, QC, sample distribution, reference prediction, final label/confidence."
    ],
    "pitfalls": [
      "Over-specific labels.",
      "Blind automated annotation.",
      "Ignoring disease-created states."
    ],
    "checks": [
      "What evidence should support an annotation?",
      "When should a label remain broad or uncertain?"
    ],
    "prereqs": [
      "f1",
      "f7"
    ]
  },
  "31": {
    "bigIdea": "Single-cell condition differential expression should respect biological replication. Pseudobulk aggregates counts within each sample and cell type so sample-level count models can compare conditions without treating cells as independent experiments.",
    "sections": [
      {
        "title": "Ask a cell-type-specific question",
        "body": "“What changes in TAC fibroblasts compared with sham fibroblasts?” is usually more interpretable than pooling every cell type into one condition test."
      },
      {
        "title": "Aggregate within sample × cell type",
        "body": "Sum raw counts across fibroblasts from mouse 1, mouse 2, etc. Each resulting pseudobulk column corresponds to an independent biological sample for that cell type."
      },
      {
        "title": "Use sample-aware models",
        "body": "Run bulk-style DE with condition and relevant covariates. Check that each cell type has enough cells and enough biological samples for a meaningful comparison."
      }
    ],
    "worked": {
      "title": "Why cell-level tests can exaggerate certainty",
      "steps": [
        "Mouse A contributes 5,000 TAC fibroblasts; Mouse B contributes 5,000 sham fibroblasts.",
        "Treating 10,000 cells as independent gives huge apparent n but only two biological units.",
        "Pseudobulk produces one fibroblast profile per mouse, correctly exposing that replication is inadequate for broad inference."
      ]
    },
    "handsOn": [
      "Use Interactive Lab 7.",
      "Sketch pseudobulk aggregation for 4 sham + 4 TAC mice.",
      "List cell types that might have too few cells per sample and how you would handle them."
    ],
    "pitfalls": [
      "Cells-as-replicates pseudoreplication.",
      "Using normalized/log values instead of appropriate counts for count-based pseudobulk.",
      "Ignoring subject/batch covariates."
    ],
    "checks": [
      "What is pseudobulk?",
      "What is the unit of replication after aggregation?"
    ],
    "prereqs": [
      "f8",
      "f9"
    ]
  },
  "32": {
    "bigIdea": "Batch correction/integration tries to reduce technical variation while preserving biological differences. Overcorrection is as dangerous as undercorrection.",
    "sections": [
      {
        "title": "Diagnose before correcting",
        "body": "Plot sample, batch, condition, cell type, and QC metrics in the unintegrated representation. Determine whether technical effects truly obstruct biological comparison."
      },
      {
        "title": "Integration learns shared structure",
        "body": "Methods align similar states across datasets using anchors, latent spaces, neighbors, or probabilistic models. Their assumptions differ; no method can distinguish biology from batch when perfectly confounded."
      },
      {
        "title": "Validate after integration",
        "body": "Known cell types should mix across technical batches where appropriate, but disease-specific states and rare populations should not disappear. Differential testing often uses original counts/sample-aware models rather than integrated expression values."
      }
    ],
    "worked": {
      "title": "Overcorrection example",
      "steps": [
        "All TAC fibroblasts are truly activated relative to sham.",
        "An aggressive integration forces TAC and sham fibroblasts into near-perfect overlap.",
        "The embedding looks clean but the disease program is suppressed.",
        "Validate condition-associated markers/pathways before declaring success."
      ]
    },
    "handsOn": [
      "Make a before/after integration checklist.",
      "For a confounded design, explain why integration cannot recover the missing causal information."
    ],
    "pitfalls": [
      "Correcting without diagnosis.",
      "Judging success only by visual mixing.",
      "Using integrated values for tests they were not designed for."
    ],
    "checks": [
      "What is overcorrection?",
      "How do you decide whether integration helped?"
    ],
    "prereqs": [
      "f8",
      "f11"
    ]
  },
  "33": {
    "bigIdea": "Each omics layer observes only part of a disease process. Integration exists to connect complementary evidence into shared biological programs while respecting modality-specific measurement properties.",
    "sections": [
      {
        "title": "RNA is not regulation or function by itself",
        "body": "RNA tells you transcript abundance; ATAC provides regulatory accessibility; proteins provide product abundance/activity clues; metabolites report biochemical state."
      },
      {
        "title": "Agreement strengthens interpretation",
        "body": "If ECM RNA, ECM accessibility, and ECM protein all increase in fibroblast-associated disease samples, a fibrosis-remodeling interpretation is stronger than any single observation."
      },
      {
        "title": "Disagreement is informative too",
        "body": "RNA/protein discordance or accessibility without transcription can reveal timing, post-transcriptional regulation, inactive poised chromatin, or technical limitations."
      }
    ],
    "worked": {
      "title": "Triangulate a circuit",
      "steps": [
        "RNA: collagen genes rise in fibroblasts.",
        "ATAC: ECM regulatory regions open.",
        "Proteomics: matrix proteins accumulate.",
        "Together: multiple independent layers support fibroblast-centered remodeling.",
        "Still distinguish evidence of association from proof of direct causal regulation."
      ]
    },
    "handsOn": [
      "For one biological process, list what RNA, ATAC, protein, and metabolite layers would each contribute."
    ],
    "pitfalls": [
      "Integrating because it is fashionable.",
      "Forcing every modality to agree.",
      "Ignoring different sample sets and missing modalities."
    ],
    "checks": [
      "What does integration add beyond separate analyses?",
      "Why can disagreement across modalities be meaningful?"
    ],
    "prereqs": [
      "f13"
    ]
  },
  "34": {
    "bigIdea": "Integration strategy depends first on experimental design: whether modalities are paired in the same biological units, which units are shared, and whether the goal is joint representation, factor discovery, or late biological comparison.",
    "sections": [
      {
        "title": "Paired versus unpaired",
        "body": "Paired data measures multiple modalities in the same cell/sample, enabling direct cross-modal relationships. Unpaired data requires alignment assumptions because the units differ."
      },
      {
        "title": "Early, intermediate, late",
        "body": "Early concatenation can be dominated by scale differences. Intermediate methods learn shared latent structure. Late integration analyzes modalities separately then compares pathways/effects."
      },
      {
        "title": "Begin with late integration",
        "body": "For newcomers, independently validating each modality makes failures visible. Joint latent models become easier to trust once you understand what each layer says alone."
      }
    ],
    "worked": {
      "title": "Choose a strategy",
      "steps": [
        "Same samples have bulk RNA+protein → MOFA or late pathway comparison are candidates.",
        "Same cells have RNA+ATAC → paired multiome methods such as WNN/MultiVI are candidates.",
        "Separate cohorts have scRNA and scATAC → mapping/alignment requires stronger assumptions."
      ]
    },
    "handsOn": [
      "Use Interactive Lab 10.",
      "For three study designs, classify paired/unpaired and early/intermediate/late options."
    ],
    "pitfalls": [
      "Choosing method by popularity rather than design.",
      "Calling unpaired alignment equivalent to paired measurement."
    ],
    "checks": [
      "What makes paired data easier to integrate?",
      "Why is late integration a good beginner starting point?"
    ],
    "prereqs": [
      "f8"
    ]
  },
  "35": {
    "bigIdea": "CCA finds pairs of weighted feature combinations that are maximally correlated across two data views. In integration workflows, CCA-like ideas identify shared structure that can support alignment or mapping.",
    "sections": [
      {
        "title": "Contrast with PCA",
        "body": "PCA seeks variation inside one dataset. CCA seeks correlated variation between two datasets/views."
      },
      {
        "title": "Canonical variables are combinations",
        "body": "CCA does not match one RNA gene to one protein directly. It builds weighted combinations in each view whose scores covary."
      },
      {
        "title": "Shared variation can be technical or biological",
        "body": "A canonical axis may reflect fibrosis, immune composition, batch, or another shared factor. Interpret loadings and metadata associations."
      }
    ],
    "worked": {
      "title": "Fibrosis canonical axis",
      "steps": [
        "RNA view: COL1A1/COL3A1/POSTN/FN1 covary.",
        "Protein view: collagen/postn/fibronectin proteins covary.",
        "CCA can identify a pair of RNA/protein combinations that rise together.",
        "Annotate the axis as fibrosis only after inspecting high-weight features and sample associations."
      ]
    },
    "handsOn": [
      "Explain CCA versus PCA in two sentences.",
      "Given two loading lists, assign a plausible biological label and one alternative technical explanation."
    ],
    "pitfalls": [
      "Treating canonical correlation as causation.",
      "Ignoring preprocessing/scale differences."
    ],
    "checks": [
      "What does CCA optimize?",
      "How would you biologically interpret a canonical axis?"
    ],
    "prereqs": [
      "f9"
    ]
  },
  "36": {
    "bigIdea": "MOFA+ decomposes multi-view variation into latent factors with sample scores and modality-specific feature weights. The factors are mathematical axes that require biological interpretation.",
    "sections": [
      {
        "title": "Views, factors, scores, weights",
        "body": "Each omics modality is a view. Samples receive factor scores; features receive weights. A factor explains some variance in one or more views."
      },
      {
        "title": "Interpret by triangulation",
        "body": "Associate factor scores with condition/phenotype, inspect top positive/negative weights in each modality, and perform pathway enrichment. A factor may be biological or technical."
      },
      {
        "title": "Missing views can be handled in some designs",
        "body": "Factor models can be useful when not every sample has every modality, but missingness pattern and sample overlap still determine what can be learned."
      }
    ],
    "worked": {
      "title": "Interpret Factor 2",
      "steps": [
        "Factor 2 scores are high in TAC.",
        "RNA weights include Col1a1/Postn; protein weights include collagen/ECM proteins.",
        "Factor explains substantial RNA+protein variance.",
        "Label: fibrosis/remodeling axis, with caveat that sample/batch metadata must be checked."
      ]
    },
    "handsOn": [
      "Make a mock MOFA factor report: condition association, variance explained, top features, pathway label, technical checks."
    ],
    "pitfalls": [
      "Calling factors “pathways” automatically.",
      "Ignoring negative loadings.",
      "Failing to check factor-batch association."
    ],
    "checks": [
      "What is a latent factor?",
      "What evidence supports giving a factor a biological label?"
    ],
    "prereqs": [
      "f9",
      "f10"
    ]
  },
  "37": {
    "bigIdea": "scVI-family models use probabilistic generative models to learn latent representations while explicitly modeling count/distributional structure and covariates. Powerful latent spaces still require biological validation.",
    "sections": [
      {
        "title": "scVI for scRNA",
        "body": "scVI models single-cell RNA counts with latent variables and can incorporate batch covariates. The latent space can support visualization, integration, mapping, and downstream analyses."
      },
      {
        "title": "totalVI for RNA+protein",
        "body": "totalVI jointly models transcript counts and antibody-derived protein measurements, accounting for modality-specific noise/background structure."
      },
      {
        "title": "MultiVI for RNA+ATAC",
        "body": "MultiVI supports multimodal RNA/accessibility settings, including paired/unpaired structures in supported designs, to learn a shared latent representation."
      },
      {
        "title": "Validate model output",
        "body": "Check known markers, cell-type preservation, sample/batch mixing, condition signal, rare states, and sensitivity to model choices. A smooth latent plot is not sufficient."
      }
    ],
    "worked": {
      "title": "Clean latent space, wrong biology",
      "steps": [
        "Model perfectly mixes batches.",
        "But a disease-specific activated fibroblast state disappears and marker differences shrink unexpectedly.",
        "This suggests overcorrection or model misspecification.",
        "Inspect original counts, condition effects, and known state markers before trusting the embedding."
      ]
    },
    "handsOn": [
      "Create a validation checklist before running scVI.",
      "For RNA+protein vs RNA+ATAC, choose totalVI or MultiVI and justify."
    ],
    "pitfalls": [
      "Treating deep models as black-box truth.",
      "Optimizing only visual mixing.",
      "Using a model that does not match the modality/design."
    ],
    "checks": [
      "Which data structure underlies scvi-tools workflows?",
      "What distinguishes totalVI and MultiVI?"
    ],
    "prereqs": [
      "f9",
      "f10"
    ]
  },
  "38": {
    "bigIdea": "Weighted Nearest Neighbor analysis combines modality-specific neighbor information with cell-specific modality weights, allowing RNA, protein, or ATAC to contribute differently across cells.",
    "sections": [
      {
        "title": "Preprocess modalities independently",
        "body": "Each modality gets an appropriate representation first—for example PCA for RNA/protein or LSI-like methods for ATAC."
      },
      {
        "title": "Learn modality usefulness per cell",
        "body": "WNN estimates which modality better predicts a cell’s neighborhood, rather than assigning one global weight to all cells."
      },
      {
        "title": "Use the joint graph downstream",
        "body": "The WNN graph can drive UMAP and clustering, while modality-specific signals remain available for interpretation."
      }
    ],
    "worked": {
      "title": "Why cell-specific weights help",
      "steps": [
        "RNA cleanly separates fibroblasts from endothelial cells.",
        "ATAC better separates resting from activated fibroblasts.",
        "A joint WNN graph can use RNA strongly for lineage separation and ATAC strongly where regulatory state is more informative."
      ]
    },
    "handsOn": [
      "Draw two modality-specific neighbor graphs for four toy cells and describe how a weighted graph might differ."
    ],
    "pitfalls": [
      "Skipping modality-specific QC.",
      "Assuming equal information content across modalities.",
      "Interpreting WNN weights as biological causality."
    ],
    "checks": [
      "What is weighted in WNN?",
      "Why preprocess each modality separately first?"
    ],
    "prereqs": [
      "f10"
    ]
  },
  "39": {
    "bigIdea": "Pathway analysis translates feature-level results into coordinated biological programs. The method and universe/ranking determine the question being asked.",
    "sections": [
      {
        "title": "Over-representation analysis",
        "body": "Start with a selected gene list and test whether pathway genes occur more often than expected relative to a defined background universe."
      },
      {
        "title": "GSEA",
        "body": "Use a ranked list of all genes and test whether members of a gene set concentrate near an extreme. This avoids a hard significance cutoff and can capture coordinated moderate effects."
      },
      {
        "title": "Gene-set scoring",
        "body": "Assign a score to each sample/cell representing relative activity/expression of a gene program. Scores are descriptive summaries and depend on the scoring method and gene set quality."
      }
    ],
    "worked": {
      "title": "ECM interpretation",
      "steps": [
        "DE list contains COL1A1, COL3A1, POSTN, FN1, TIMP1, MMP2.",
        "ORA may enrich ECM organization/collagen pathways.",
        "GSEA can detect a broader ECM shift even if some genes miss a cutoff.",
        "Write the biological conclusion, not only the database identifier."
      ]
    },
    "handsOn": [
      "For a ranked DE table, decide ORA vs GSEA and explain.",
      "Write a background-gene universe for an RNA-seq enrichment analysis.",
      "Turn “GO:XXXX enriched” into a biological sentence with cell type and condition."
    ],
    "pitfalls": [
      "Using all genome genes as background when only a subset was testable.",
      "Cherry-picking gene sets.",
      "Treating enrichment as causal proof."
    ],
    "checks": [
      "How do ORA and GSEA differ?",
      "Why does the gene universe matter?"
    ],
    "prereqs": [
      "f9"
    ]
  },
  "40": {
    "bigIdea": "Regulatory-program inference connects accessible DNA, motifs, transcription factors, target genes, and sometimes cell-cell signals into mechanistic hypotheses.",
    "sections": [
      {
        "title": "Motif enrichment suggests TF families",
        "body": "A motif is a sequence preference, often shared among related TFs. Enrichment in disease-open peaks suggests candidate regulators but does not identify exact binding alone."
      },
      {
        "title": "Peak-to-gene links need evidence",
        "body": "Nearest-gene assignment is a heuristic. Correlation, co-accessibility, paired multiome data, and chromatin-contact assays can strengthen links."
      },
      {
        "title": "Cell-cell communication adds another layer",
        "body": "Ligand-receptor analyses infer potential signaling based on expression and curated interactions. They do not directly measure secretion, binding, or downstream response in most datasets."
      }
    ],
    "worked": {
      "title": "Macrophage-to-fibroblast hypothesis",
      "steps": [
        "Macrophages express a cytokine ligand after injury.",
        "Fibroblasts express its receptor.",
        "Fibroblast ATAC/RNA show downstream regulatory and ECM programs.",
        "This supports a communication hypothesis.",
        "Perturb ligand/receptor or use spatial/functional evidence to strengthen causality."
      ]
    },
    "handsOn": [
      "Build one ligand→receptor→TF→target→phenotype chain.",
      "Mark which steps are directly observed and which are inferred."
    ],
    "pitfalls": [
      "Equating motif with TF binding.",
      "Nearest peak=gene certainty.",
      "Treating ligand-receptor software scores as measured communication."
    ],
    "checks": [
      "What evidence supports a regulatory program?",
      "What does cell-cell communication inference not directly measure?"
    ],
    "prereqs": [
      "f4",
      "f5"
    ]
  },
  "41": {
    "bigIdea": "Label transfer uses a labeled reference to predict labels or embeddings for a query dataset. It is useful for consistency and speed but is only as good as reference relevance and out-of-reference detection.",
    "sections": [
      {
        "title": "Reference and query",
        "body": "Reference contains trusted labels; query contains new cells. Mapping finds query cells similar to reference states and transfers labels or probabilities."
      },
      {
        "title": "Confidence matters",
        "body": "Store prediction scores and flag low-confidence or mixed assignments. Novel disease states may map poorly because they do not exist in the reference."
      },
      {
        "title": "Validate transferred labels",
        "body": "Check marker genes, tissue/species/technology compatibility, sample composition, and whether disease-specific populations were forced into the closest normal label."
      }
    ],
    "worked": {
      "title": "Novel disease state",
      "steps": [
        "Reference has resting fibroblasts but no activated disease fibroblasts.",
        "Activated query fibroblasts map to “fibroblast” with moderate confidence.",
        "Broad lineage label may be correct while fine state label is missing.",
        "Manual marker/pathway analysis should identify the novel state rather than accepting the reference vocabulary as complete."
      ]
    },
    "handsOn": [
      "Design a label-transfer report with predicted label, confidence, key markers, and manual decision."
    ],
    "pitfalls": [
      "Treating prediction as ground truth.",
      "Using wrong tissue/species reference.",
      "Forcing low-confidence cells into known labels."
    ],
    "checks": [
      "What makes a good reference?",
      "How do you detect possible novel query states?"
    ],
    "prereqs": [
      "f7"
    ]
  },
  "42": {
    "bigIdea": "Dashboards are a communication layer over validated analysis outputs. They should help biologists answer well-defined questions without allowing the interface to imply stronger conclusions than the analysis supports.",
    "sections": [
      {
        "title": "Start from user questions",
        "body": "Examples: where is gene X expressed, how does a pathway change by condition within a cell type, what are top DE genes, and how many samples support the comparison?"
      },
      {
        "title": "Precompute expensive/statistical analysis",
        "body": "A static or lightweight dashboard should display validated outputs rather than recomputing complex DE incorrectly on arbitrary subsets."
      },
      {
        "title": "Guardrails are features",
        "body": "Show sample counts, comparison definitions, processing methods, warnings about UMAP, and download provenance. Prevent ambiguous controls or invalid comparisons."
      }
    ],
    "worked": {
      "title": "Good gene explorer",
      "steps": [
        "User chooses gene and cell type.",
        "Plot shows expression by condition plus sample-level context.",
        "A DE table shows precomputed effect size/padj.",
        "Documentation explains normalization and replicate unit.",
        "Download includes comparison metadata."
      ]
    },
    "handsOn": [
      "Write five questions your dashboard should answer.",
      "For each, decide what must be precomputed and what can be filtered interactively."
    ],
    "pitfalls": [
      "Building UI before validating analysis.",
      "Hiding sample counts.",
      "Allowing user to read UMAP as quantitative evidence."
    ],
    "checks": [
      "What belongs in analysis versus interface layer?",
      "Which warnings should a single-cell dashboard show?"
    ]
  },
  "43": {
    "bigIdea": "Streamlit turns Python scripts into reactive data apps quickly. It is excellent for prototypes and internal tools but normally requires a Python runtime, unlike a pure GitHub Pages site.",
    "sections": [
      {
        "title": "Rerun mental model",
        "body": "Widgets change state and the script reruns top-to-bottom, with caching/session tools available for expensive work. This is simpler than manual callback graphs for many apps."
      },
      {
        "title": "Use precomputed results when possible",
        "body": "Load tables/embeddings generated by a validated pipeline. Interactive filtering should not silently change the statistical model."
      },
      {
        "title": "Deployment distinction",
        "body": "GitHub Pages serves static files only. Streamlit apps usually need Streamlit Community Cloud, a server, container platform, or institutional infrastructure."
      }
    ],
    "worked": {
      "title": "Minimal explorer",
      "steps": [
        "Read a DE CSV.",
        "Select cell type.",
        "Filter the table.",
        "Plot top genes.",
        "Add download button and methodology note."
      ]
    },
    "handsOn": [
      "Write a 15-line Streamlit prototype from a CSV.",
      "List which computations should not be rerun on every widget change."
    ],
    "pitfalls": [
      "Putting raw patient data into public deployment.",
      "Recomputing inferential statistics on arbitrary filters without safeguards."
    ],
    "checks": [
      "When is Streamlit a good fit?",
      "Why can’t normal Streamlit run directly on GitHub Pages?"
    ],
    "prereqs": [
      "f12"
    ],
    "code": "import streamlit as st\nimport pandas as pd\n\ndf = pd.read_csv(\"de_results.csv\")\ncell_type = st.selectbox(\"Cell type\", sorted(df.cell_type.unique()))\nst.dataframe(df[df.cell_type == cell_type])"
  },
  "44": {
    "bigIdea": "Dash combines Plotly components with explicit callbacks, offering more control over application layout and reactive behavior than simpler script-rerun frameworks.",
    "sections": [
      {
        "title": "Layout plus callbacks",
        "body": "Layout declares components. Callbacks define dependencies: when an input property changes, compute and update output properties."
      },
      {
        "title": "Plotly provides interactive scientific graphics",
        "body": "Hover, zoom, selection, and linked views can improve exploration, but interactions should preserve clear axes, units, and statistical context."
      },
      {
        "title": "More control means more application engineering",
        "body": "Complex callback graphs, state, caching, deployment, and performance require deliberate design. Choose Dash when that control is needed, not by default."
      }
    ],
    "worked": {
      "title": "Linked DE explorer",
      "steps": [
        "Dropdown selects cell type.",
        "Callback filters a precomputed DE table.",
        "Volcano plot updates.",
        "Clicking a gene updates expression panel.",
        "Download returns the exact filtered table with comparison metadata."
      ]
    },
    "handsOn": [
      "Sketch a callback dependency graph for a gene explorer.",
      "Explain when Dash is preferable to Streamlit."
    ],
    "pitfalls": [
      "Circular/opaque callbacks.",
      "Interactive plots without scientific guardrails."
    ],
    "checks": [
      "What is a callback?",
      "What extra control does Dash offer?"
    ]
  },
  "45": {
    "bigIdea": "Shiny provides R-native reactive web applications, making it a natural interface when the analysis stack is based on Seurat, Bioconductor, DESeq2, and ggplot2.",
    "sections": [
      {
        "title": "UI and server/reactivity",
        "body": "UI defines controls/output placeholders; server logic computes reactive values and renders plots/tables in response to inputs."
      },
      {
        "title": "Keep analysis pipelines separate",
        "body": "Load stable derived objects/results where practical. The Shiny app should not become the only place where important analysis logic exists."
      },
      {
        "title": "Deployment requires an R runtime",
        "body": "Like Streamlit/Dash, ordinary Shiny apps are server-backed and are not directly served by GitHub Pages."
      }
    ],
    "worked": {
      "title": "Seurat results explorer",
      "steps": [
        "Precompute markers and DE results in R pipeline.",
        "Shiny UI selects cell type/gene.",
        "Server filters result tables and renders ggplot/DT outputs.",
        "Documentation links back to pipeline version."
      ]
    },
    "handsOn": [
      "Compare Streamlit, Dash, and Shiny across language, reactivity model, control, and deployment."
    ],
    "pitfalls": [
      "Embedding undocumented analysis only in server.R.",
      "Ignoring deployment/data privacy."
    ],
    "checks": [
      "When is Shiny the natural choice?",
      "Why separate analysis from app logic?"
    ]
  },
  "46": {
    "bigIdea": "Basic HTML, CSS, and JavaScript let you understand how a browser renders structure, style, and interaction. You only need enough to customize scientific interfaces and static sites initially.",
    "sections": [
      {
        "title": "HTML is semantic structure",
        "body": "Headings, buttons, tables, forms, sections, and links define content. Semantic elements improve accessibility and maintainability."
      },
      {
        "title": "CSS controls presentation",
        "body": "Layout, typography, spacing, responsive behavior, and visual states belong in CSS rather than repeated inline styling."
      },
      {
        "title": "JavaScript controls behavior",
        "body": "Event listeners respond to clicks/inputs, manipulate the DOM, fetch JSON/CSV, and store local state. This course itself uses these tools so it can run on GitHub Pages without a server."
      }
    ],
    "worked": {
      "title": "Static interactive plot selector",
      "steps": [
        "HTML creates a select element and plot container.",
        "JavaScript listens for selection changes.",
        "Precomputed JSON is filtered in the browser.",
        "The chart updates without a backend."
      ]
    },
    "handsOn": [
      "Open this course’s index.html and identify HTML/CSS/JS roles.",
      "Modify a copy of one text label and one CSS spacing rule."
    ],
    "pitfalls": [
      "Putting secrets in frontend JavaScript.",
      "Trying to run arbitrary Python server code in GitHub Pages."
    ],
    "checks": [
      "What runs in the browser on GitHub Pages?",
      "What is the role of each HTML/CSS/JS layer?"
    ]
  },
  "47": {
    "bigIdea": "An API is a documented interface for software communication. In a scientific app it can separate a frontend from data/analysis services, but a static site can also work entirely from precomputed files.",
    "sections": [
      {
        "title": "Request and response",
        "body": "A client requests a resource or operation; the server returns structured data, commonly JSON. Endpoints define available operations and parameters."
      },
      {
        "title": "Static alternative",
        "body": "For GitHub Pages, precomputed JSON/CSV can act as a simple data layer. Browser JavaScript fetches these files without a custom backend."
      },
      {
        "title": "Design stable contracts",
        "body": "Whether API or static JSON, define field names, units, comparison IDs, and versions so the frontend does not depend on undocumented assumptions."
      }
    ],
    "worked": {
      "title": "DE endpoint concept",
      "steps": [
        "Request: cell_type=fibroblast&comparison=TAC_vs_sham.",
        "Response: rows containing gene, log2FC, padj, baseMean, sample counts.",
        "Frontend renders table/plot.",
        "Documentation explains that results were precomputed with a specific model."
      ]
    },
    "handsOn": [
      "Design a JSON schema for a DE result.",
      "Decide which fields are necessary to prevent misinterpretation."
    ],
    "pitfalls": [
      "Returning values without units/comparison metadata.",
      "Exposing sensitive raw data unnecessarily."
    ],
    "checks": [
      "What problem does an API solve?",
      "When can static JSON replace an API?"
    ],
    "prereqs": [
      "f12"
    ]
  },
  "48": {
    "bigIdea": "Scientific visualization is part of statistical reasoning. A plot should make a specific comparison visible, expose uncertainty/sample structure when relevant, and avoid visual encodings that imply unsupported conclusions.",
    "sections": [
      {
        "title": "Choose plot by question",
        "body": "UMAP shows embedding structure; violin/box/strip plots show distributions; dot plots summarize markers; heatmaps show patterns; MA/volcano plots summarize DE; bar plots show composition; line plots show time courses."
      },
      {
        "title": "Show the unit of inference",
        "body": "When comparing conditions, sample-level points are often more informative than only thousands of cell-level points. Figures should communicate n and hierarchy."
      },
      {
        "title": "Titles and captions are analysis",
        "body": "A caption should state what is plotted, units/transformations, comparison, statistical method, and major caveats. Color should encode defined variables consistently."
      }
    ],
    "worked": {
      "title": "Fix an overclaiming UMAP caption",
      "steps": [
        "Bad: “TAC cells are far from sham, proving major biological divergence.”",
        "Better: “UMAP visualization suggests condition-associated separation within fibroblasts; marker, sample-level, and differential analyses were used to quantify the difference.”"
      ]
    },
    "handsOn": [
      "For one result, choose the most appropriate plot and justify it.",
      "Rewrite three misleading plot captions.",
      "Design a figure that shows both cells and sample-level summaries."
    ],
    "pitfalls": [
      "Rainbow aesthetics without meaning.",
      "Hidden sample sizes.",
      "UMAP over-interpretation.",
      "Volcano plots that label p-value only."
    ],
    "checks": [
      "What question does each common plot answer?",
      "What statistical context belongs in a caption?"
    ],
    "prereqs": [
      "f9"
    ]
  },
  "49": {
    "bigIdea": "Documentation is a safety layer. It tells users what data are included, how they were processed, what each plot means, which comparisons are valid, and what conclusions the tool does not support.",
    "sections": [
      {
        "title": "Data provenance",
        "body": "State cohorts/samples, species, tissue, modalities, genome/annotation, processing pipeline, QC filters, and versions."
      },
      {
        "title": "Interpretation guidance",
        "body": "Explain normalization, DE contrasts, adjusted p-values, pathway scores, UMAP limitations, and whether values are cell-level or pseudobulk/sample-level."
      },
      {
        "title": "Operational guidance",
        "body": "Explain navigation, downloads, field definitions, update date, maintainers, issue reporting, and privacy restrictions."
      }
    ],
    "worked": {
      "title": "A warning that prevents misuse",
      "steps": [
        "Plot: UMAP colored by condition.",
        "Documentation: UMAP is a visualization of a neighbor graph; distances are not exact biological distances.",
        "Condition differences should be evaluated with sample-aware statistical analysis.",
        "This short warning prevents a common over-interpretation."
      ]
    },
    "handsOn": [
      "Write a one-page README for a hypothetical cardiac single-cell explorer.",
      "Include “What not to infer” section."
    ],
    "pitfalls": [
      "Only documenting buttons.",
      "Omitting pipeline versions/comparison definitions.",
      "No warnings about known limitations."
    ],
    "checks": [
      "What minimum information should every dashboard document?",
      "Why is “what not to infer” important?"
    ],
    "prereqs": [
      "f12"
    ]
  },
  "50": {
    "bigIdea": "The end-to-end workflow is a decision tree: begin with the biological question and experimental units, understand modalities/files/metadata, perform QC and appropriate modeling, then integrate evidence into a mechanism and communicate uncertainty.",
    "sections": [
      {
        "title": "Phase 1: frame the study",
        "body": "Define disease/model, control, tissue, modality, biological replicate, pairing, batch, and primary question before analysis."
      },
      {
        "title": "Phase 2: validate measurements",
        "body": "Inventory files, identifiers, reference versions, metadata, raw/processed state, and QC. Decide what data are trustworthy enough for downstream inference."
      },
      {
        "title": "Phase 3: analyze at the right biological level",
        "body": "For single-cell, annotate cell types/states and compare conditions with sample-aware methods. For each modality, use its appropriate normalization/model."
      },
      {
        "title": "Phase 4: synthesize and communicate",
        "body": "Translate feature lists into pathways/programs, compare layers, distinguish observation from inference, state limitations, and expose reproducible outputs."
      }
    ],
    "worked": {
      "title": "First hour with an unfamiliar project",
      "steps": [
        "Read README/sample sheet; do not run UMAP first.",
        "Identify sample/condition/batch/replicate structure.",
        "Inventory raw and processed files.",
        "Check species/genome/annotation/identifier types.",
        "Review QC and processing provenance.",
        "Write the exact biological contrast before opening a statistics tool."
      ]
    },
    "handsOn": [
      "Use the chapter’s 16-question workflow on a public or toy dataset.",
      "Write answers in a project intake.md file.",
      "Mark every unanswered item as a risk/blocker."
    ],
    "pitfalls": [
      "Starting with favorite tool rather than question.",
      "Skipping metadata audit.",
      "Interpreting before verifying replicate/design."
    ],
    "checks": [
      "Can you reconstruct the 16-step mental workflow without notes?",
      "Which steps occur before any differential-expression test?"
    ],
    "prereqs": [
      "f8",
      "f12"
    ]
  },
  "51": {
    "bigIdea": "A mature biological interpretation integrates observations across cell type, modality, pathway, and tissue phenotype while clearly separating measured results from mechanistic hypotheses.",
    "sections": [
      {
        "title": "Build from observations",
        "body": "Start with directly supported results: cell-state abundance, DE genes, pathway enrichment, accessible regions, motif enrichment, protein changes."
      },
      {
        "title": "Link only justified arrows",
        "body": "Use “supports,” “consistent with,” or “suggests” for inferred mechanisms. Reserve causal language for designs with perturbation/temporal/direct evidence."
      },
      {
        "title": "Include alternatives and limitations",
        "body": "Could composition explain the result? Is batch confounded? Are sample numbers small? Does a peak-to-gene link rely only on proximity? A strong interpretation names plausible alternatives."
      },
      {
        "title": "End with a testable next step",
        "body": "A mechanism is more useful when it predicts what should happen under perturbation, in another cohort, or in an orthogonal assay."
      }
    ],
    "worked": {
      "title": "From results to paragraph",
      "steps": [
        "Observation: activated fibroblast abundance increases in TAC.",
        "DE: ECM genes increase within TAC fibroblasts.",
        "ATAC: ECM-associated accessibility rises.",
        "Proteomics: ECM proteins rise.",
        "Interpretation: convergent evidence supports a fibroblast-centered remodeling program.",
        "Limitation: regulatory links are associative unless directly tested.",
        "Next step: perturb candidate regulator or validate in an independent dataset/assay."
      ]
    },
    "handsOn": [
      "Take any three findings from the course and write an interpretation paragraph with labels: Observation, Statistical result, Interpretation, Limitation, Next test."
    ],
    "pitfalls": [
      "Writing a story that outruns the data.",
      "Ignoring negative or discordant modalities.",
      "Omitting alternative explanations."
    ],
    "checks": [
      "What makes an interpretation “mature”?",
      "How do you distinguish observation from mechanism?"
    ],
    "prereqs": [
      "f4",
      "f9"
    ]
  }
};
