window.DEEP_LESSONS = {
  "f0": {
    "overview": "This is a skill-building course, not a reading challenge. The goal is to turn unfamiliar biological data into a sequence of answerable questions, reproducible analyses, and cautious biological interpretations.",
    "plan": [
      {
        "time": "10 min",
        "task": "Create a learning repository and folder structure."
      },
      {
        "time": "15 min",
        "task": "Learn the five-step study loop used throughout the site."
      },
      {
        "time": "15 min",
        "task": "Do the first explain-back and error-log exercise."
      }
    ],
    "sections": [
      {
        "title": "What competence looks like",
        "paragraphs": [
          "A competent omics analyst does not need to remember every command. They can look at a study and ask: what was measured, in which biological units, with what controls, using which files, and what claims are justified by the design?",
          "That is the central habit this course trains. Biology tells you what the variables mean. Statistics tells you how uncertain the comparison is. Computing lets you perform the analysis reproducibly. Interpretation connects the result back to a biological question."
        ],
        "bullets": [
          "You can identify the biological replicate.",
          "You can distinguish a measurement from an interpretation.",
          "You can explain why a processing step is necessary.",
          "You can reproduce what you did from code and metadata."
        ]
      },
      {
        "title": "Use a project structure from day one",
        "paragraphs": [
          "Treat every learning exercise like a tiny research project. A predictable directory structure prevents the common beginner problem where raw data, transformed data, figures, and scripts become mixed together."
        ],
        "code": "omics-learning/\n  README.md\n  notes/\n  data/\n    raw/\n    processed/\n  scripts/\n  notebooks/\n  results/\n    tables/\n    figures/\n  environments/",
        "callout": "Raw data should be treated as read-only. Create new processed files rather than silently overwriting the originals."
      },
      {
        "title": "The five-step learning loop",
        "paragraphs": [
          "For every topic, first build a mental model. Then manipulate a tiny example. Next, touch a real file or piece of code. After that, explain the result in plain language. Finally, answer a mastery question without notes.",
          "If you cannot explain a concept without repeating jargon, you probably recognize the words but do not yet own the idea."
        ],
        "bullets": [
          "1. Concept: what exists and why?",
          "2. Tiny example: calculate or classify something yourself.",
          "3. File/code: make the concept concrete.",
          "4. Explain-back: state what happened in ordinary language.",
          "5. Mastery gate: apply it in a new situation."
        ]
      },
      {
        "title": "Keep an error log",
        "paragraphs": [
          "Errors are useful training data. Keep a short file called mistakes.md. Each time something surprises you, record the symptom, the cause, and the rule you learned. Over time this becomes your personal troubleshooting manual.",
          "Examples include mixing human and mouse gene symbols, using the wrong genome build, treating cells as independent replicates, or forgetting which matrix layer contains raw counts."
        ]
      }
    ],
    "worked": {
      "title": "Worked example: from vague request to analysis questions",
      "steps": [
        "Request: “Find what changes in diseased heart single-cell data.”",
        "Ask what disease/model and what control condition were used.",
        "Ask what the biological replicate is: patient, mouse, sample, or something else.",
        "Ask whether the data are cells or nuclei and whether raw counts are available.",
        "Ask whether samples were processed across batches and whether condition is confounded with batch.",
        "Only then choose QC, annotation, differential analysis, and interpretation steps."
      ],
      "result": "Notice that the useful work started before any Scanpy or Seurat command."
    },
    "practice": [
      {
        "title": "Set up your repository",
        "instructions": [
          "Create the folder structure above.",
          "Write a one-paragraph README describing your goal: become able to analyze and interpret omics data.",
          "Create mistakes.md with three empty headings: Symptom, Cause, Rule learned."
        ],
        "answer": "There is no single correct wording. The important outcome is a reproducible place to keep your work."
      },
      {
        "title": "Explain-back",
        "instructions": [
          "In 60 seconds, explain the difference between learning a command and understanding an analysis decision.",
          "Give one example of a decision that cannot be solved by memorizing syntax."
        ],
        "answer": "A strong answer mentions design/QC/statistical assumptions, not merely package names."
      }
    ],
    "checks": [
      {
        "q": "What should determine whether you move on from a lesson?",
        "choices": [
          "The estimated reading time",
          "Whether you can apply and explain the concept",
          "Whether you finished every external link",
          "Whether you memorized the commands"
        ],
        "a": 1,
        "why": "Mastery is demonstrated by transfer: applying the idea to a new example and explaining why the step is valid."
      }
    ],
    "terms": [
      "biological question",
      "measurement",
      "replicate",
      "metadata",
      "reproducibility",
      "provenance"
    ],
    "takeaway": "Your job is not to become a walking command reference. Your job is to reason from study design to data to defensible biological interpretation."
  },
  "f1": {
    "overview": "Omics measurements come from biological material organized at several levels. You need to know what an organ, tissue, cell type, cell state, organelle, and molecule are so that you can interpret what a sample actually contains.",
    "plan": [
      {
        "time": "35 min",
        "task": "Learn biological organization from organism to molecule."
      },
      {
        "time": "30 min",
        "task": "Learn cell compartments and why assay location matters."
      },
      {
        "time": "25 min",
        "task": "Distinguish cell type, state, lineage, and composition."
      },
      {
        "time": "30 min",
        "task": "Work through the bulk-tissue mixture example."
      }
    ],
    "sections": [
      {
        "title": "Biology is hierarchical",
        "paragraphs": [
          "An organism contains organs. An organ is built from tissues. A tissue contains multiple cell types embedded in extracellular material. A cell contains organelles and molecular machinery. Omics assays usually measure molecules but the biological question may live at a higher level.",
          "This matters because a gene-expression change in a piece of heart tissue can arise from a change inside a cell type, a change in the proportion of cell types, or both."
        ],
        "table": {
          "headers": [
            "Level",
            "Example in heart",
            "Why it matters for data"
          ],
          "rows": [
            [
              "Organism",
              "mouse or patient",
              "Often the true independent biological replicate"
            ],
            [
              "Organ",
              "heart",
              "Defines broad physiological context"
            ],
            [
              "Tissue/region",
              "left ventricle",
              "Different regions have different cell composition and function"
            ],
            [
              "Cell type",
              "fibroblast",
              "Different cell types express different gene programs"
            ],
            [
              "Cell state",
              "activated fibroblast",
              "Disease can shift state without changing lineage identity"
            ],
            [
              "Organelle",
              "nucleus, mitochondrion",
              "Determines what molecules are available to an assay"
            ],
            [
              "Molecule",
              "RNA, protein, metabolite",
              "Direct object measured by an omics assay"
            ]
          ]
        }
      },
      {
        "title": "A cell is compartmentalized",
        "paragraphs": [
          "The plasma membrane separates the cell from its environment. The nucleus contains most genomic DNA. The cytoplasm contains ribosomes and many RNAs and proteins. Mitochondria produce much of the ATP used by energy-demanding cells such as cardiomyocytes.",
          "The compartment you isolate changes the measurement. Whole-cell RNA sequencing captures cytoplasmic and nuclear RNA. Single-nucleus RNA sequencing enriches nuclear RNA and often includes more unspliced or intronic signal. That is a measurement difference, not merely a software difference."
        ]
      },
      {
        "title": "Cell type versus cell state",
        "paragraphs": [
          "Cell type is a relatively stable identity linked to lineage and core function. Fibroblasts, endothelial cells, cardiomyocytes, and macrophages are examples. Cell state describes a context-dependent program inside a type: activated, stressed, proliferating, inflammatory, hypoxic, or cycling.",
          "In single-cell analysis, broad clusters can correspond to cell types, while finer subclusters or continuous gradients can represent states. You should not assume every cluster is a new cell type."
        ],
        "callout": "A useful sentence template is: “Within [cell type], [condition] is associated with a [state/program] characterized by [genes/pathways].”"
      },
      {
        "title": "Composition can mimic regulation",
        "paragraphs": [
          "Suppose fibroblasts make far more collagen RNA than cardiomyocytes. If a diseased tissue contains twice as many fibroblasts, bulk collagen RNA can rise even if each fibroblast behaves identically. Conversely, collagen can rise because fibroblasts activate while their abundance stays constant.",
          "This is one reason single-cell and single-nucleus methods are powerful: they let you separate changes in cell abundance from changes within a cell type, although those analyses still require careful replication and statistics."
        ]
      }
    ],
    "worked": {
      "title": "Worked example: why bulk tissue can fool you",
      "steps": [
        "Healthy tissue: 10 fibroblasts each contribute 10 collagen units; other cells contribute 0. Total = 100.",
        "Disease scenario A: 20 fibroblasts still contribute 10 each. Total = 200 because composition changed.",
        "Disease scenario B: 10 fibroblasts now contribute 20 each. Total = 200 because cell state/expression changed.",
        "Disease scenario C: 20 fibroblasts contribute 20 each. Total = 400 because both changed."
      ],
      "result": "The same bulk direction (“collagen increased”) can have different biological explanations."
    },
    "practice": [
      {
        "title": "Hierarchy exercise",
        "instructions": [
          "Pick a heart-disease question.",
          "Write one example at each level: organism, organ, tissue, cell type, cell state, molecule.",
          "Circle the level that is independently replicated in the experiment."
        ],
        "answer": "For a mouse TAC study, the mouse is usually the independent biological replicate; cells from one mouse are nested observations."
      },
      {
        "title": "Mixture reasoning",
        "instructions": [
          "Open Interactive Lab 2 after this lesson.",
          "Make the bulk collagen signal double in two different ways.",
          "Write two distinct biological interpretations that produce the same bulk observation."
        ],
        "answer": "One should change fibroblast proportion; another should change collagen per fibroblast."
      }
    ],
    "checks": [
      {
        "q": "A cluster of fibroblasts strongly expresses stress genes after TAC. What is the safest first interpretation?",
        "choices": [
          "A new organ formed",
          "A fibroblast state changed",
          "The cells must be doublets",
          "Every cell in the heart changed identically"
        ],
        "a": 1,
        "why": "Stress or activation programs commonly represent a state within a cell type."
      },
      {
        "q": "Why can bulk RNA-seq show higher collagen expression?",
        "choices": [
          "Only because each fibroblast increased collagen",
          "Only because there are more fibroblasts",
          "Because composition, within-cell regulation, or both can change",
          "Because RNA-seq directly measures collagen protein"
        ],
        "a": 2,
        "why": "Bulk tissue averages molecules across the mixture of cells."
      }
    ],
    "terms": [
      "organ",
      "tissue",
      "cell type",
      "cell state",
      "organelle",
      "composition",
      "lineage",
      "extracellular matrix"
    ],
    "takeaway": "Always ask which biological level generated the measurement and whether a tissue-level change could be caused by composition rather than regulation within cells."
  },
  "f2": {
    "overview": "Genomic coordinates, gene annotations, RNA-seq quantification, and ATAC peaks all depend on a concrete model of DNA, chromosomes, genes, transcripts, exons, introns, and reference genomes.",
    "plan": [
      {
        "time": "30 min",
        "task": "Learn DNA, chromosomes, genome, and gene structure."
      },
      {
        "time": "30 min",
        "task": "Learn genes versus transcripts and isoforms."
      },
      {
        "time": "30 min",
        "task": "Learn regulatory regions and genomic coordinates."
      },
      {
        "time": "30 min",
        "task": "Work through a gene-annotation example."
      }
    ],
    "sections": [
      {
        "title": "DNA, chromosomes, and the genome",
        "paragraphs": [
          "DNA is a polymer built from four nucleotide bases: A, C, G, and T. The sequence stores information used by cells. In eukaryotes, long DNA molecules are packaged into chromosomes. The genome is the complete genomic DNA sequence of an organism, conventionally represented by a reference assembly for analysis.",
          "A reference genome is not “the DNA of every person.” It is a coordinate framework. When a read aligns to chromosome 1 at a particular position, that statement only has meaning relative to a specific assembly version."
        ]
      },
      {
        "title": "A gene is not the same as a transcript",
        "paragraphs": [
          "A gene is a genomic locus that can produce functional RNA products. Protein-coding genes are transcribed into precursor RNA, which may be spliced into one or more mature transcript isoforms. A transcript is therefore one RNA product; a gene can have several transcripts.",
          "Exons are sequence segments retained in a mature transcript. Introns are intervening segments removed during splicing in the simplest model. Different combinations of exons can produce different isoforms."
        ],
        "table": {
          "headers": [
            "Term",
            "Think of it as",
            "Typical analysis consequence"
          ],
          "rows": [
            [
              "Gene",
              "genomic locus / production unit",
              "gene-level count table"
            ],
            [
              "Transcript",
              "one RNA isoform from a gene",
              "transcript-level quantification"
            ],
            [
              "Exon",
              "retained transcript segment",
              "read assignment and splice junctions"
            ],
            [
              "Intron",
              "intervening region often removed",
              "important in nascent/nuclear RNA"
            ]
          ]
        }
      },
      {
        "title": "Strand and direction",
        "paragraphs": [
          "DNA has two antiparallel strands. Genes can be encoded on either strand. Genomic files therefore often include strand information. A coordinate alone may not capture the full biological meaning of a feature.",
          "Sequencing protocols can also be stranded or unstranded. Incorrect strandedness assumptions during quantification can cause reads to be assigned incorrectly."
        ]
      },
      {
        "title": "Promoters and enhancers",
        "paragraphs": [
          "Promoters are regulatory regions near transcription start sites where transcriptional machinery assembles. Enhancers are regulatory regions that can influence gene expression from farther away. A regulatory element can act in a cell-type-specific and state-specific way.",
          "ATAC-seq can reveal regions of accessible chromatin, but an accessible region is not automatically an enhancer and does not by itself prove that the nearest gene is regulated by it."
        ]
      },
      {
        "title": "Coordinate systems are an engineering detail with biological consequences",
        "paragraphs": [
          "Genomic data are represented by chromosome and position intervals. BED files typically describe intervals; BAM files store aligned reads; peak files store candidate accessible or enriched regions. Mixing coordinate systems or genome assemblies can make features appear to move or disappear.",
          "This is why every serious project records genome assembly and annotation versions in the README or pipeline configuration."
        ]
      }
    ],
    "worked": {
      "title": "Worked example: gene versus transcript counting",
      "steps": [
        "Imagine Gene G has exons 1, 2, and 3.",
        "Transcript A contains exons 1-2-3; Transcript B contains exons 1-3.",
        "A read mapping to exon 1 is compatible with both isoforms.",
        "A read spanning the exon 1-to-2 junction supports Transcript A more specifically.",
        "Gene-level quantification may combine evidence across isoforms, while transcript-level methods try to estimate how much came from each transcript."
      ],
      "result": "The distinction matters when biology involves alternative splicing, even though many beginner RNA-seq analyses start at gene level."
    },
    "practice": [
      {
        "title": "Draw a gene",
        "instructions": [
          "Draw a chromosome segment.",
          "Mark a promoter, three exons, two introns, and one distal enhancer.",
          "Draw two transcript isoforms from the same gene.",
          "Explain which objects are genomic DNA and which are RNA products."
        ],
        "answer": "The promoter/enhancer/exons/introns are genomic regions; the mature transcript contains selected exon sequence after processing."
      },
      {
        "title": "Coordinate sanity check",
        "instructions": [
          "Write: chr1:1000-1200, genome build GRCh38.",
          "Now remove “GRCh38” and explain what information has been lost."
        ],
        "answer": "The coordinate can no longer be interpreted unambiguously because assemblies use different coordinate systems."
      }
    ],
    "checks": [
      {
        "q": "Which statement is correct?",
        "choices": [
          "Every gene has exactly one transcript",
          "A transcript is the same thing as a chromosome",
          "One gene can produce multiple transcript isoforms",
          "An enhancer must be inside an exon"
        ],
        "a": 2,
        "why": "Alternative transcription and splicing can produce multiple transcripts from one gene."
      },
      {
        "q": "Why must a genomic coordinate include a reference assembly?",
        "choices": [
          "Because chromosome names are always random",
          "Because positions are defined relative to a particular assembly",
          "Because RNA has no sequence",
          "Because all assemblies have identical coordinates"
        ],
        "a": 1,
        "why": "Genome builds differ in sequence and coordinate representation."
      }
    ],
    "terms": [
      "DNA",
      "nucleotide",
      "chromosome",
      "genome",
      "gene",
      "transcript",
      "exon",
      "intron",
      "promoter",
      "enhancer",
      "strand",
      "reference assembly"
    ],
    "takeaway": "Genes are genomic loci; transcripts are RNA products. Every genomic interval is meaningful only in the context of a specific reference assembly and annotation."
  },
  "f3": {
    "overview": "Transcriptomics measures RNA molecules. To interpret RNA-seq correctly, you need to know how RNA is produced, processed, degraded, and translated—and why RNA abundance is an imperfect proxy for cellular function.",
    "plan": [
      {
        "time": "25 min",
        "task": "Learn transcription and RNA species."
      },
      {
        "time": "30 min",
        "task": "Learn splicing, isoforms, and mature RNA."
      },
      {
        "time": "25 min",
        "task": "Learn gene-expression abundance and turnover."
      },
      {
        "time": "25 min",
        "task": "Connect whole-cell and nuclear RNA measurements."
      },
      {
        "time": "25 min",
        "task": "Work through an RNA-to-protein mismatch example."
      }
    ],
    "sections": [
      {
        "title": "Transcription produces RNA",
        "paragraphs": [
          "RNA polymerase uses DNA as a template to synthesize RNA. For a protein-coding gene, the first product is often a precursor RNA containing both exonic and intronic sequence. RNA processing can include capping, splicing, and polyadenylation.",
          "RNA-seq does not usually observe transcription directly. It observes RNA molecules present at sampling time after the combined effects of synthesis, processing, localization, and degradation."
        ]
      },
      {
        "title": "Splicing and isoforms",
        "paragraphs": [
          "Splicing removes introns and joins exons. Alternative splicing can produce different mature transcripts from the same gene. Those transcripts may encode different protein isoforms or have different stability and regulation.",
          "Gene-level count analyses intentionally collapse some of that complexity. That is often useful, but it means a gene-level result can miss isoform switching."
        ]
      },
      {
        "title": "RNA abundance is a dynamic balance",
        "paragraphs": [
          "If transcription increases but degradation also increases, steady-state RNA abundance may change little. If transcription is stable but degradation slows, RNA abundance can rise. Therefore, “more RNA” does not uniquely identify the upstream mechanism.",
          "Single-cell RNA measurements add another layer of sampling noise because only a fraction of molecules are captured from each cell."
        ]
      },
      {
        "title": "mRNA is not protein activity",
        "paragraphs": [
          "mRNA can be translated into protein, but the relationship is regulated. Translation efficiency, protein degradation, secretion, localization, and post-translational modifications all matter. A kinase can become active through phosphorylation without any change in its mRNA abundance.",
          "This is exactly why proteomics and phosphoproteomics can add information beyond transcriptomics."
        ]
      },
      {
        "title": "Whole-cell RNA versus nuclear RNA",
        "paragraphs": [
          "Whole-cell scRNA-seq includes RNA from nucleus and cytoplasm. snRNA-seq isolates nuclei, so it measures a different RNA composition with relatively more unspliced/nuclear transcripts and fewer cytoplasmic RNAs.",
          "For adult heart, nuclei can be easier to isolate than intact cardiomyocytes, so snRNA-seq is common. But you should avoid directly treating scRNA-seq and snRNA-seq values as equivalent measurements."
        ]
      }
    ],
    "worked": {
      "title": "Worked example: why RNA and protein can disagree",
      "steps": [
        "Condition A and B have the same receptor mRNA abundance.",
        "In condition B, translation of the receptor is increased, so receptor protein rises.",
        "A downstream kinase is then phosphorylated, increasing pathway activity.",
        "RNA-seq alone may show little at the receptor gene, proteomics may show more receptor, and phosphoproteomics may show the strongest evidence of signaling activation."
      ],
      "result": "Different omics layers answer different measurement questions. Disagreement can be biologically informative."
    },
    "practice": [
      {
        "title": "Central-dogma explanation",
        "instructions": [
          "Explain DNA → RNA → protein without using the words “gene expression” until the end.",
          "Add one place where regulation can occur at each arrow."
        ],
        "answer": "Examples: transcription at DNA→RNA; RNA degradation or translation at RNA→protein; phosphorylation or protein degradation after protein production."
      },
      {
        "title": "Nucleus versus cell",
        "instructions": [
          "List two reasons snRNA-seq can differ from scRNA-seq.",
          "State why that matters for comparing datasets."
        ],
        "answer": "Different compartments and RNA species are sampled; cytoplasmic transcripts may be depleted and intronic/nuclear signal enriched in nuclei."
      }
    ],
    "checks": [
      {
        "q": "What does a higher RNA count most directly support?",
        "choices": [
          "The protein must be more active",
          "More RNA molecules were measured for that feature after processing/capture",
          "The enhancer is definitely open",
          "The cell is definitely a different type"
        ],
        "a": 1,
        "why": "RNA abundance is the direct measurement; protein activity and regulatory mechanism require additional evidence."
      }
    ],
    "terms": [
      "transcription",
      "RNA polymerase",
      "pre-mRNA",
      "splicing",
      "isoform",
      "mRNA",
      "RNA degradation",
      "translation",
      "steady state",
      "intronic reads"
    ],
    "takeaway": "RNA abundance is a measurement of RNA molecules at sampling time, not a direct measurement of protein activity or transcriptional mechanism."
  },
  "f4": {
    "overview": "Proteins execute most cellular functions. Signaling pathways connect extracellular or intracellular inputs to protein activity, transcriptional regulation, metabolism, and cell behavior.",
    "plan": [
      {
        "time": "30 min",
        "task": "Learn protein roles and structure-function intuition."
      },
      {
        "time": "30 min",
        "task": "Learn receptors, ligands, kinases, and phosphorylation."
      },
      {
        "time": "30 min",
        "task": "Learn transcription factors and feedback."
      },
      {
        "time": "30 min",
        "task": "Build a cardiac signaling circuit from input to phenotype."
      }
    ],
    "sections": [
      {
        "title": "Proteins are functional molecules",
        "paragraphs": [
          "Proteins can be structural components, enzymes, channels, receptors, transporters, motors, antibodies, extracellular-matrix components, or transcriptional regulators. A protein’s abundance matters, but so can its location, modification state, binding partners, and conformation.",
          "For cardiac biology, examples include sarcomeric proteins that generate force, ion channels that shape electrical activity, collagen in extracellular matrix, and enzymes that control metabolism."
        ]
      },
      {
        "title": "Signals are converted into intracellular changes",
        "paragraphs": [
          "A ligand can bind a receptor, changing the receptor’s activity. The signal may then propagate through kinases, phosphatases, second messengers, calcium, small GTPases, or other molecular interactions. These steps can be fast because they modify proteins that already exist.",
          "This matters for omics interpretation: RNA-seq may not capture rapid signaling activation if the main change is phosphorylation rather than transcription."
        ]
      },
      {
        "title": "Transcription factors connect signaling to gene regulation",
        "paragraphs": [
          "Transcription factors are proteins that recognize DNA sequence motifs and influence transcription. Signaling can change their abundance, localization, or activity. Once active, they may alter many target genes, producing a coordinated program rather than a single-gene response.",
          "ATAC-seq motif enrichment can suggest which transcription-factor families might be involved, while RNA-seq can show whether downstream genes change. Neither alone proves direct regulation."
        ]
      },
      {
        "title": "Networks have feedback and context",
        "paragraphs": [
          "Pathway diagrams are simplified maps. Real cells contain branching, redundancy, feedback, crosstalk, and cell-type-specific wiring. The same ligand can have different effects depending on which receptors and downstream components a cell expresses.",
          "In multi-omics work, the goal is often to assemble evidence across layers into a plausible circuit while being explicit about which arrows are directly measured and which are hypotheses."
        ]
      }
    ],
    "worked": {
      "title": "Worked example: pressure overload to fibrosis",
      "steps": [
        "Pressure overload mechanically stresses cardiac tissue.",
        "Stress and injury alter signaling in cardiomyocytes, immune cells, and fibroblasts.",
        "Cytokines and mechanical signals activate fibroblast receptors and intracellular pathways.",
        "Transcription factors and chromatin programs increase extracellular-matrix gene expression.",
        "Collagen and other matrix proteins accumulate, increasing tissue stiffness."
      ],
      "result": "Each arrow could be supported by a different assay. A multi-omics story is strongest when the layers agree without pretending correlation is direct causation."
    },
    "practice": [
      {
        "title": "Build a signaling chain",
        "instructions": [
          "Choose a stimulus: hypoxia, inflammation, or mechanical stretch.",
          "Write a six-step chain: input → receptor/sensor → signaling → TF → gene program → cell behavior.",
          "Mark which steps RNA-seq, ATAC-seq, proteomics, or phosphoproteomics could observe."
        ],
        "answer": "There are many valid chains; the important skill is matching each proposed step to the evidence type that could support it."
      }
    ],
    "checks": [
      {
        "q": "A kinase has unchanged mRNA but much higher phosphorylation. What is the best interpretation?",
        "choices": [
          "The data are contradictory",
          "The kinase may be activated post-translationally",
          "The gene must be deleted",
          "RNA-seq directly measured phosphorylation"
        ],
        "a": 1,
        "why": "Phosphorylation can alter protein activity without changing transcript abundance."
      }
    ],
    "terms": [
      "protein",
      "enzyme",
      "ligand",
      "receptor",
      "kinase",
      "phosphatase",
      "phosphorylation",
      "transcription factor",
      "motif",
      "feedback"
    ],
    "takeaway": "Pathway activity is not equivalent to mRNA abundance. Always ask which molecular layer was actually measured."
  },
  "f5": {
    "overview": "Epigenomic assays make sense when you understand how DNA is packaged and how regulatory elements become accessible to transcriptional machinery.",
    "plan": [
      {
        "time": "30 min",
        "task": "Learn chromatin, nucleosomes, and accessibility."
      },
      {
        "time": "30 min",
        "task": "Learn promoters, enhancers, silencers, and motifs."
      },
      {
        "time": "30 min",
        "task": "Connect ATAC signal to regulatory hypotheses."
      },
      {
        "time": "30 min",
        "task": "Practice distinguishing evidence from causal claims."
      }
    ],
    "sections": [
      {
        "title": "Chromatin packages DNA",
        "paragraphs": [
          "Eukaryotic DNA is wrapped around histone proteins to form nucleosomes and higher-order chromatin. Packaging is dynamic. Some regions are relatively accessible to regulatory proteins; others are less accessible.",
          "“Open” and “closed” are useful mental models but not binary physical states. Accessibility is quantitative and depends on cell type, state, locus, and assay."
        ]
      },
      {
        "title": "Regulatory elements organize transcription",
        "paragraphs": [
          "Promoters are near transcription start sites and are central to initiating transcription. Enhancers can act from farther away and often show strong cell-type specificity. Silencers can reduce transcription, and insulator-like elements can influence regulatory boundaries.",
          "A motif is a recurring DNA sequence pattern preferred by a transcription factor or family. Finding a motif enriched in accessible regions suggests a regulatory hypothesis; it does not prove the factor is bound or causally active."
        ]
      },
      {
        "title": "What ATAC-seq adds",
        "paragraphs": [
          "ATAC-seq uses a transposase that preferentially inserts adapters into accessible DNA. After sequencing and alignment, regions with many fragments can be called as peaks. A peak indicates accessible chromatin relative to background.",
          "Differential accessibility asks whether a region is more or less accessible between conditions. Linking that region to a gene may use proximity, correlation, paired RNA+ATAC, or other chromatin-contact information."
        ]
      },
      {
        "title": "Evidence ladder for a regulatory claim",
        "paragraphs": [
          "Regulatory conclusions should become stronger as evidence accumulates. Accessibility alone is a clue. Accessibility plus motif enrichment is a stronger clue. Accessibility plus transcription-factor activity plus correlated target-gene expression is stronger still. Perturbation provides much stronger causal evidence."
        ],
        "table": {
          "headers": [
            "Evidence",
            "What it supports",
            "What it does NOT prove"
          ],
          "rows": [
            [
              "Open ATAC peak",
              "region is accessible",
              "it regulates nearest gene"
            ],
            [
              "Motif enrichment",
              "TF family may act there",
              "TF is definitely bound"
            ],
            [
              "TF RNA increased",
              "TF transcript abundance increased",
              "TF protein is active"
            ],
            [
              "Peak-gene correlation",
              "features covary",
              "direct causal regulation"
            ],
            [
              "TF perturbation changes target",
              "causal support under experiment",
              "universality in every context"
            ]
          ]
        }
      }
    ],
    "worked": {
      "title": "Worked example: an accessible peak near COL1A1",
      "steps": [
        "A fibroblast ATAC peak becomes more accessible after disease.",
        "The peak lies 40 kb from COL1A1 and contains a motif for a fibrosis-associated TF family.",
        "COL1A1 RNA also increases in the same fibroblast state.",
        "This supports a regulatory hypothesis linking accessibility, TF activity, and collagen expression.",
        "It still does not prove that this exact peak directly controls COL1A1 without stronger linkage or perturbation evidence."
      ],
      "result": "Use language such as “consistent with” or “suggests” unless the experiment supports causality."
    },
    "practice": [
      {
        "title": "Claim-strength exercise",
        "instructions": [
          "Write three versions of a conclusion from the worked example: weak evidence, moderate evidence, strong causal evidence.",
          "Underline the words that change as evidence strengthens."
        ],
        "answer": "Weak: “peak opens near COL1A1.” Moderate: “pattern is consistent with regulatory activation.” Strong: after perturbation, “the element/TF contributes causally under the tested conditions.”"
      }
    ],
    "checks": [
      {
        "q": "What does an ATAC-seq peak most directly indicate?",
        "choices": [
          "A protein is abundant",
          "A genomic region is relatively accessible",
          "A gene is definitely translated",
          "A metabolite is increased"
        ],
        "a": 1,
        "why": "ATAC-seq is an accessibility assay."
      }
    ],
    "terms": [
      "chromatin",
      "nucleosome",
      "accessibility",
      "promoter",
      "enhancer",
      "silencer",
      "motif",
      "peak",
      "differential accessibility",
      "peak-to-gene link"
    ],
    "takeaway": "ATAC-seq measures accessibility. Regulatory mechanism is inferred by combining accessibility with additional evidence, not by assuming the nearest gene is the target."
  },
  "f6": {
    "overview": "Most sequencing workflows begin with molecules, convert them into a library, produce reads, and then use computational processing to turn those reads into counts or genomic signals.",
    "plan": [
      {
        "time": "30 min",
        "task": "Learn libraries, fragments, adapters, and reads."
      },
      {
        "time": "30 min",
        "task": "Learn FASTQ and quality scores."
      },
      {
        "time": "30 min",
        "task": "Learn paired-end reads, depth, coverage, and mapping."
      },
      {
        "time": "30 min",
        "task": "Learn barcodes and UMIs."
      },
      {
        "time": "30 min",
        "task": "Trace RNA-seq and single-cell data from molecule to matrix."
      }
    ],
    "sections": [
      {
        "title": "A sequencing library is prepared material, not a software library",
        "paragraphs": [
          "In wet-lab sequencing, a library is a collection of DNA fragments that have been prepared for sequencing, usually with adapters attached. RNA assays first convert RNA into sequenceable DNA-derived material. ATAC-seq generates fragments while inserting adapters into accessible chromatin.",
          "Library preparation determines what molecules can be observed and introduces biases. Computational analysis cannot fully recover molecules that were never captured."
        ]
      },
      {
        "title": "Reads are instrument observations",
        "paragraphs": [
          "A sequencing instrument reports a nucleotide sequence called a read plus quality scores. FASTQ is the standard text format that stores the read identifier, sequence, and encoded per-base quality information.",
          "A read is not the same as the original biological molecule because molecules can be amplified and multiple reads may arise from the same source molecule."
        ],
        "code": "@read_001\nACGTTGCA...\n+\nFFFHHHGF...",
        "callout": "A real FASTQ file can contain millions of records. You usually inspect it with command-line tools rather than opening it in a text editor."
      },
      {
        "title": "Paired-end sequencing and fragment information",
        "paragraphs": [
          "With paired-end sequencing, both ends of the same library fragment are read. This provides more information about where the fragment came from and can improve alignment, splice detection, or fragment-length inference depending on the assay.",
          "Read length is the number of bases sequenced per read. Insert or fragment length refers to the underlying library fragment. They are related but not identical."
        ]
      },
      {
        "title": "Depth and coverage are not interchangeable",
        "paragraphs": [
          "Sequencing depth broadly refers to how much sequencing was generated. In RNA-seq, deeper sequencing can reveal more low-abundance transcripts. In genomic assays, coverage may refer to how many reads overlap positions or regions.",
          "More depth does not automatically fix poor biological replication, confounding, or bad sample quality."
        ]
      },
      {
        "title": "Barcodes and UMIs solve different problems",
        "paragraphs": [
          "A sample barcode identifies which sample a read came from after multiplexed sequencing. A cell barcode identifies which droplet or cell partition a molecule came from in droplet-based single-cell assays.",
          "A unique molecular identifier (UMI) tags an original molecule before amplification. Reads with the same cell barcode, feature assignment, and UMI can often be collapsed to reduce PCR duplicate inflation."
        ]
      },
      {
        "title": "From RNA molecule to count matrix",
        "paragraphs": [
          "For bulk RNA-seq: RNA → library → reads → alignment/pseudoalignment → assignment to genes/transcripts → gene-by-sample count matrix. For droplet scRNA-seq: RNA molecule → cell barcode + UMI → reads → alignment/assignment → UMI counting → feature-by-barcode matrix.",
          "At each transformation, information is summarized. The final matrix is easier to analyze but hides details that remain available in earlier files such as FASTQ or BAM."
        ]
      }
    ],
    "worked": {
      "title": "Worked example: PCR duplicates and UMIs",
      "steps": [
        "One RNA molecule receives UMI A17 before amplification.",
        "PCR creates 50 copies of that molecule.",
        "Sequencing produces 12 reads from those copies, all with UMI A17.",
        "Without UMI logic, 12 reads might look like 12 molecules.",
        "With UMI collapsing, the evidence is closer to one captured original molecule."
      ],
      "result": "UMIs reduce one form of amplification bias, though UMI collisions and sequencing errors still require careful processing."
    },
    "practice": [
      {
        "title": "Trace a file",
        "instructions": [
          "Write the sequence FASTQ → alignment/quantification → count matrix.",
          "Under each arrow, write one thing that can go wrong."
        ],
        "answer": "Examples: low read quality, contamination, wrong reference, ambiguous mapping, incorrect annotation, barcode/UMI errors."
      },
      {
        "title": "Inspect the supplied toy data",
        "instructions": [
          "Open practice/bulk_counts.csv after downloading the course.",
          "Identify rows, columns, and which values are counts.",
          "Explain what information is missing until you also inspect practice/bulk_metadata.csv."
        ],
        "answer": "Counts tell you abundance-like measurements; metadata tells you condition/sample design required for biological comparison."
      }
    ],
    "checks": [
      {
        "q": "What is the role of a UMI?",
        "choices": [
          "Identify the genome assembly",
          "Help distinguish original captured molecules from amplification copies",
          "Store a p-value",
          "Mark an enhancer"
        ],
        "a": 1,
        "why": "UMIs are molecular tags introduced before amplification."
      },
      {
        "q": "Does more sequencing depth replace biological replicates?",
        "choices": [
          "Yes",
          "No"
        ],
        "a": 1,
        "why": "Depth improves measurement of the same sampled material; replication captures independent biological variability."
      }
    ],
    "terms": [
      "library",
      "adapter",
      "fragment",
      "read",
      "FASTQ",
      "quality score",
      "paired-end",
      "sequencing depth",
      "barcode",
      "cell barcode",
      "UMI",
      "PCR duplicate"
    ],
    "takeaway": "Know the physical path from molecule to read to matrix. It prevents you from treating processed counts as magical numbers divorced from how they were measured."
  },
  "f7": {
    "overview": "A large fraction of bioinformatics errors are bookkeeping errors involving genome builds, annotations, gene identifiers, coordinate conventions, and species mappings.",
    "plan": [
      {
        "time": "25 min",
        "task": "Learn genome assemblies and annotation versions."
      },
      {
        "time": "30 min",
        "task": "Learn GTF/GFF, BED, BAM, and feature coordinates."
      },
      {
        "time": "30 min",
        "task": "Learn gene symbols, Ensembl IDs, Entrez IDs, and aliases."
      },
      {
        "time": "25 min",
        "task": "Learn orthology and species conventions."
      },
      {
        "time": "30 min",
        "task": "Do identifier- and coordinate-sanity exercises."
      }
    ],
    "sections": [
      {
        "title": "Reference assembly versus annotation",
        "paragraphs": [
          "The reference assembly is the genomic sequence and coordinate system. Annotation is a catalog of interpreted features—genes, transcripts, exons, and other elements—placed on that assembly. They are related but distinct versioned resources.",
          "If reads are aligned to one assembly but quantified with an incompatible annotation, features can be missed or misassigned."
        ]
      },
      {
        "title": "Common genomic file roles",
        "paragraphs": [
          "GTF/GFF describes annotated genomic features. BED represents intervals. BAM/SAM stores alignments. bigWig stores continuous or binned signal for genome-browser visualization. peak formats describe called enriched/accessibility intervals.",
          "These formats often use different conventions for indexing and coordinates. Mature pipelines handle this consistently; ad-hoc manual conversion deserves caution."
        ],
        "table": {
          "headers": [
            "File",
            "Core content",
            "Typical question"
          ],
          "rows": [
            [
              "GTF/GFF",
              "annotated genes/transcripts/exons",
              "where are known features?"
            ],
            [
              "BED",
              "genomic intervals",
              "where are these regions?"
            ],
            [
              "BAM",
              "aligned reads",
              "where did reads map?"
            ],
            [
              "bigWig",
              "genomic signal",
              "where is signal high?"
            ],
            [
              "narrowPeak",
              "called peaks",
              "which regions are enriched/open?"
            ]
          ]
        }
      },
      {
        "title": "Gene symbols are labels, not immutable primary keys",
        "paragraphs": [
          "A symbol such as COL1A1 is readable and useful in figures. But symbols can change, aliases can persist, and different species use different capitalization conventions. Stable identifiers such as Ensembl gene IDs are often safer as computational keys.",
          "A good workflow keeps stable IDs and symbols as separate columns instead of repeatedly converting and discarding one."
        ]
      },
      {
        "title": "Species mapping requires orthology",
        "paragraphs": [
          "The mouse gene Col1a1 and human COL1A1 are related, but cross-species comparison should not rely on capitalization tricks. Orthology databases model evolutionary relationships, and one-to-many relationships can complicate mapping.",
          "When transferring a gene set across species, record how orthologs were chosen and how unmapped or ambiguous genes were handled."
        ]
      },
      {
        "title": "Provenance prevents silent mismatch",
        "paragraphs": [
          "Every project README should record species, genome assembly, annotation source/version, gene-identifier type, and major pipeline version. This information is part of the analysis, not administrative decoration."
        ]
      }
    ],
    "worked": {
      "title": "Worked example: why a gene “disappears”",
      "steps": [
        "A collaborator gives you a marker list using old gene symbols.",
        "Your count matrix uses Ensembl stable IDs without symbols.",
        "A direct string match returns zero hits.",
        "The problem is not biology; it is identifier representation.",
        "You join through an annotation table, retain both IDs, and record the mapping version."
      ],
      "result": "Before concluding that a feature is absent, check identifier type, species, and annotation version."
    },
    "practice": [
      {
        "title": "Identifier audit",
        "instructions": [
          "Take any three gene names from the cardiac chapters.",
          "Write columns: input label, species, identifier type, mapping source/version, final stable ID.",
          "Explain why the mapping itself should be reproducible."
        ],
        "answer": "Aliases and database versions change; future reruns need to know exactly how labels were resolved."
      },
      {
        "title": "Genome build audit",
        "instructions": [
          "Write a checklist for receiving an ATAC peak file from a collaborator.",
          "Include at least species, genome build, coordinate format, and sample metadata."
        ],
        "answer": "A strong checklist also includes peak caller/pipeline, blacklist handling, and whether peaks are per-sample or consensus."
      }
    ],
    "checks": [
      {
        "q": "Which is the safest computational key for long-lived analysis?",
        "choices": [
          "A display color",
          "A stable gene identifier plus retained symbol",
          "The current row number",
          "A hand-written nickname"
        ],
        "a": 1,
        "why": "Stable identifiers are designed for computational tracking; keep readable symbols as annotations."
      }
    ],
    "terms": [
      "reference assembly",
      "annotation",
      "GTF",
      "GFF",
      "BED",
      "BAM",
      "bigWig",
      "gene symbol",
      "Ensembl ID",
      "alias",
      "ortholog"
    ],
    "takeaway": "Before debugging statistics, verify species, assembly, annotation, identifiers, and coordinate conventions."
  },
  "f8": {
    "overview": "Experimental design determines what a dataset can answer. This lesson is deliberately long because no downstream software can rescue missing replication or perfect confounding.",
    "plan": [
      {
        "time": "35 min",
        "task": "Learn experimental units and biological versus technical replication."
      },
      {
        "time": "35 min",
        "task": "Learn controls, randomization, blocking, and batches."
      },
      {
        "time": "40 min",
        "task": "Learn confounding using design tables."
      },
      {
        "time": "30 min",
        "task": "Learn paired/repeated-measures designs."
      },
      {
        "time": "30 min",
        "task": "Learn single-cell nesting and pseudoreplication."
      },
      {
        "time": "30 min",
        "task": "Audit three toy studies and rewrite bad designs."
      }
    ],
    "sections": [
      {
        "title": "The experimental unit is the unit independently assigned or sampled",
        "paragraphs": [
          "If eight mice receive TAC or sham surgery, the mice are experimental units. Thousands of cells measured from each mouse provide rich within-mouse information, but the disease treatment was not independently assigned to each cell.",
          "In a patient study, the patient is usually the biological replicate. In cell culture, the answer depends on what was independently cultured and treated; multiple wells split from the same culture may be technical or nested replicates rather than fully independent biological replicates."
        ]
      },
      {
        "title": "Biological and technical replication answer different questions",
        "paragraphs": [
          "Biological replicates capture variability across independent biological units. Technical replicates capture variability from measurement procedures applied repeatedly to the same or closely related material.",
          "Both can be useful, but they are not interchangeable. Statistical inference about a biological condition requires independent biological information at the relevant level."
        ],
        "table": {
          "headers": [
            "Example",
            "Biological replicate",
            "Technical/nested observation"
          ],
          "rows": [
            [
              "TAC mouse study",
              "mouse",
              "cells/nuclei from that mouse"
            ],
            [
              "Human heart cohort",
              "patient",
              "multiple cells from same biopsy"
            ],
            [
              "RNA-seq library rerun",
              "original sample",
              "second sequencing run"
            ],
            [
              "Paired patient biopsies",
              "patient pair",
              "two within-patient conditions/time points"
            ]
          ]
        }
      },
      {
        "title": "Controls isolate the intended contrast",
        "paragraphs": [
          "A sham surgery controls for anesthesia, incision, handling, and other surgical effects while omitting the constriction. That makes TAC versus sham a more specific estimate of pressure-overload-related effects than TAC versus untouched animals.",
          "A control does not make a study automatically unbiased. Age, sex, genotype, cage, operator, processing day, sequencing run, and many other variables can still differ."
        ]
      },
      {
        "title": "Confounding means effects cannot be separated",
        "paragraphs": [
          "Suppose all sham samples were processed on Monday and all TAC samples on Friday. If gene expression differs, condition and day point in exactly the same direction. No statistical model can uniquely determine whether the difference is disease or processing day from this dataset alone.",
          "Balancing conditions across batches and randomizing processing order reduce this risk. Metadata must preserve these variables so they can be diagnosed later."
        ],
        "callout": "A batch effect is not automatically bad. The dangerous case is when batch aligns with the biological comparison so strongly that the effects cannot be separated."
      },
      {
        "title": "Paired designs can be powerful",
        "paragraphs": [
          "If the same patient contributes before/after or matched tissue measurements, observations are paired. The analysis should account for subject identity rather than pretending the samples are independent.",
          "Pairing can reduce unexplained between-person variability, but it also creates a repeated-measures structure that must be modeled correctly."
        ]
      },
      {
        "title": "Single-cell data are nested",
        "paragraphs": [
          "Cells are sampled within biological samples. This hierarchical structure is why pseudobulk methods aggregate counts by sample within cell type for many differential-expression questions.",
          "Treating every cell as an independent replicate can produce artificially small p-values because thousands of correlated/nested cells are mistaken for thousands of independent experiments."
        ]
      },
      {
        "title": "Design first, analysis second",
        "paragraphs": [
          "Before opening a count matrix, build a sample table with one row per biological sample and columns for condition, subject, batch, sex, age, tissue region, library chemistry, and any other important variables. Then inspect whether condition is balanced across potential confounders.",
          "This table should be created before choosing a statistical formula because the formula represents the experimental design."
        ]
      }
    ],
    "worked": {
      "title": "Worked example: diagnose confounding",
      "steps": [
        "Samples S1-S4 are sham and all were sequenced in Run1.",
        "Samples S5-S8 are TAC and all were sequenced in Run2.",
        "A model containing both condition and run cannot estimate their effects independently because condition perfectly predicts run.",
        "Adding more cells from each sample does not solve the problem.",
        "A better design would distribute sham and TAC samples across both runs, ideally with randomized order and balanced sample properties."
      ],
      "result": "Confounding is a design limitation, not a normalization problem."
    },
    "practice": [
      {
        "title": "Find the replicate",
        "instructions": [
          "Case A: 6 mice, 3 TAC and 3 sham, 5,000 nuclei per mouse. Identify the replicate.",
          "Case B: 4 patients measured before and after treatment. Identify the replicate structure.",
          "Case C: one cell line culture split into 12 wells after expansion. Decide what information you need before calling wells biological replicates."
        ],
        "answer": "A: mouse. B: patient with paired measurements. C: independence depends on how cultures were generated and treated; wells from one shared culture are not automatically independent biological replicates."
      },
      {
        "title": "Design-table audit",
        "instructions": [
          "Open practice/bulk_metadata.csv.",
          "Ask whether condition is balanced across batch.",
          "Write the model variables you would want to consider."
        ],
        "answer": "Use the actual columns; the exercise is to reason from metadata rather than jump to a fixed formula."
      }
    ],
    "checks": [
      {
        "q": "You have one TAC mouse and 10,000 cells from it. How many independent TAC biological replicates do you have?",
        "choices": [
          "10,000",
          "1",
          "Depends on UMAP resolution",
          "20,000 if paired-end"
        ],
        "a": 1,
        "why": "Cells are nested within the one mouse; they are not independent treatment replicates."
      },
      {
        "q": "All controls are in batch A and all cases in batch B. What is the central problem?",
        "choices": [
          "Low sequencing depth",
          "Perfect confounding of condition and batch",
          "Too many genes",
          "Too many controls"
        ],
        "a": 1,
        "why": "The dataset cannot separate condition from batch because the variables are aligned."
      }
    ],
    "terms": [
      "experimental unit",
      "biological replicate",
      "technical replicate",
      "control",
      "sham",
      "batch",
      "confounding",
      "randomization",
      "blocking",
      "paired design",
      "pseudoreplication"
    ],
    "takeaway": "The sample/experimental unit—not the number of cells or reads—sets the foundation for biological inference."
  },
  "f9": {
    "overview": "You do not need a statistics degree to begin omics, but you do need a working model of variation, uncertainty, effect size, hypothesis tests, multiple testing, count distributions, and replication.",
    "plan": [
      {
        "time": "45 min",
        "task": "Descriptive statistics, distributions, variance, and logs."
      },
      {
        "time": "45 min",
        "task": "Sampling variability, standard error, and confidence intervals."
      },
      {
        "time": "45 min",
        "task": "Effect size, fold change, and log2 fold change."
      },
      {
        "time": "60 min",
        "task": "Hypothesis testing and p-values."
      },
      {
        "time": "45 min",
        "task": "Multiple testing, FDR, and adjusted p-values."
      },
      {
        "time": "45 min",
        "task": "Count data, Poisson intuition, overdispersion, and negative binomial models."
      },
      {
        "time": "30 min",
        "task": "Correlation, causation, power, and practical interpretation."
      }
    ],
    "sections": [
      {
        "title": "Start with distributions, not only averages",
        "paragraphs": [
          "A mean summarizes the center of a set of values, but two groups can have the same mean and very different spread. Variance and standard deviation describe dispersion. Median and quantiles are useful when distributions are skewed or contain outliers.",
          "Omics measurements are often right-skewed: many features are low and a few are very high. Log transformations can compress large values and make multiplicative changes easier to reason about."
        ],
        "table": {
          "headers": [
            "Values",
            "Mean",
            "Median",
            "Observation"
          ],
          "rows": [
            [
              "2, 3, 4, 5, 6",
              "4",
              "4",
              "roughly symmetric"
            ],
            [
              "2, 3, 4, 5, 50",
              "12.8",
              "4",
              "mean is pulled by outlier"
            ]
          ]
        }
      },
      {
        "title": "Samples vary even when biology is “the same”",
        "paragraphs": [
          "If you repeatedly sample mice from the same population, their measurements differ. That biological variability is the reason replicates are needed. A statistical model asks whether the observed condition difference is large relative to expected variability.",
          "Standard error describes uncertainty in an estimated quantity such as a mean or model coefficient. More independent information generally reduces uncertainty, but more nested observations do not replace independent replicates."
        ]
      },
      {
        "title": "Effect size answers “how much?”",
        "paragraphs": [
          "Fold change compares two positive quantities as a ratio. If expression is 200 in TAC and 100 in sham, the fold change TAC/sham is 2. On a log2 scale, log2(2)=1. If TAC is 50 and sham is 100, fold change is 0.5 and log2(0.5)=-1.",
          "Log2 fold change is symmetric around zero: +1 means doubling and -1 means halving. This symmetry makes differential-expression plots easier to interpret."
        ],
        "code": "fold_change = condition_B / condition_A\nlog2FC = log2(fold_change)\n\n2x higher  -> log2FC = +1\n4x higher  -> log2FC = +2\n2x lower   -> log2FC = -1\n4x lower   -> log2FC = -2"
      },
      {
        "title": "A p-value is conditional on a model",
        "paragraphs": [
          "A p-value is the probability, assuming the null model and its assumptions, of obtaining data at least as incompatible with that null as what was observed. It is not the probability that the null hypothesis is true, and 1-p is not the probability that your biological hypothesis is correct.",
          "A small p-value can accompany a tiny effect when sample size is large. A large biologically important effect can have an uncertain p-value when replication is weak. Report and interpret effect size and uncertainty together."
        ]
      },
      {
        "title": "Omics creates a multiple-testing problem",
        "paragraphs": [
          "If you test 20,000 genes at a raw threshold of p<0.05, even a world with no true differences can produce many small p-values by chance. Multiple-testing procedures adjust the discovery criterion to control an error rate across the family of tests.",
          "False discovery rate (FDR) methods such as Benjamini-Hochberg aim to control the expected proportion of false discoveries among rejected hypotheses under stated assumptions. “padj” in DE tables is often an FDR-adjusted p-value."
        ],
        "callout": "Do not filter genes only by adjusted p-value and then describe every retained gene as biologically important. Magnitude, expression level, consistency, pathway context, and study design matter."
      },
      {
        "title": "Why count data need count-aware models",
        "paragraphs": [
          "RNA-seq starts from counts of fragments or molecules. Counts are non-negative integers and their variance changes with mean abundance. A simple Poisson model assumes variance equals the mean, which is often too restrictive for biological RNA-seq data.",
          "Negative-binomial models add a dispersion parameter that allows variance to exceed the mean. Tools such as DESeq2 estimate gene-wise mean-variance relationships and use a generalized linear model framework for condition effects."
        ]
      },
      {
        "title": "Correlation is not causation",
        "paragraphs": [
          "If two genes co-vary, possibilities include direct regulation, shared upstream regulation, cell-composition effects, technical artifacts, or coincidence. Correlation is evidence of association, not a unique mechanism.",
          "Similarly, a pathway score that rises with disease severity can be useful without proving that the pathway causes disease."
        ]
      },
      {
        "title": "Power depends heavily on independent replication and variability",
        "paragraphs": [
          "Statistical power is the probability of detecting an effect of a particular size under a design and model. It increases with larger effects, lower variability, better measurement, and more independent replicates. Sequencing more deeply can improve measurement precision, but once measurement is adequate, additional biological samples are often more valuable for inference than extreme depth.",
          "Power calculations in omics can be complex, but the qualitative principle is essential: uncertainty is driven by independent sample information."
        ]
      }
    ],
    "worked": {
      "title": "Worked example: significant but trivial versus large but uncertain",
      "steps": [
        "Gene A changes by log2FC = 0.08 (about 1.06×) with padj = 1e-8 in a very large cohort.",
        "Gene B changes by log2FC = 2.0 (4×) with padj = 0.08 in a small, variable cohort.",
        "Gene A is statistically convincing but may be biologically small depending on context.",
        "Gene B is biologically large but statistically uncertain; it deserves cautious language and perhaps more replication.",
        "Neither result should be summarized by p-value alone."
      ],
      "result": "A mature interpretation separates magnitude, uncertainty, and biological relevance."
    },
    "practice": [
      {
        "title": "Fold-change drill",
        "instructions": [
          "Calculate log2FC for 100→200, 100→50, 25→100, and 80→80.",
          "Verify with Interactive Lab 1."
        ],
        "answer": "100→200: +1; 100→50: -1; 25→100: +2; 80→80: 0."
      },
      {
        "title": "Multiple-testing intuition",
        "instructions": [
          "Imagine 20,000 tests where no genes truly differ.",
          "At raw p<0.05, calculate the rough expected number below threshold if p-values were uniform.",
          "Explain why this motivates FDR control."
        ],
        "answer": "About 1,000 (=20,000×0.05) would be expected below 0.05 by chance in the idealized null case."
      },
      {
        "title": "Interpret a DE row",
        "instructions": [
          "Create a fictional row with baseMean, log2FC, p-value, padj.",
          "Write one sentence about effect magnitude and one separate sentence about statistical evidence."
        ],
        "answer": "The exercise is successful if magnitude and statistical evidence are not conflated."
      }
    ],
    "checks": [
      {
        "q": "log2FC = -2 corresponds to what fold change?",
        "choices": [
          "4× higher",
          "2× higher",
          "4× lower (0.25×)",
          "No change"
        ],
        "a": 2,
        "why": "2^-2 = 0.25, so the numerator condition is one quarter of the denominator."
      },
      {
        "q": "A p-value of 0.01 means:",
        "choices": [
          "There is a 99% chance the biological hypothesis is true",
          "Under the null model, data this incompatible or more would occur with probability 0.01",
          "The effect is large",
          "Only 1% of measured genes are false"
        ],
        "a": 1,
        "why": "The p-value is conditional on the null model and assumptions; it is not a posterior probability of the hypothesis."
      },
      {
        "q": "Why adjust for multiple testing?",
        "choices": [
          "Because RNA-seq has only one gene",
          "Because thousands of simultaneous tests create many chance small p-values",
          "Because adjusted p-values make fold changes larger",
          "Because it removes batch effects"
        ],
        "a": 1,
        "why": "Multiple-testing correction addresses the family of hypothesis tests, not effect size or batch."
      }
    ],
    "terms": [
      "distribution",
      "mean",
      "median",
      "variance",
      "standard deviation",
      "standard error",
      "confidence interval",
      "effect size",
      "fold change",
      "log2 fold change",
      "null hypothesis",
      "p-value",
      "FDR",
      "adjusted p-value",
      "dispersion",
      "negative binomial",
      "power",
      "correlation"
    ],
    "takeaway": "Interpret omics statistics as a combination of effect size, uncertainty, multiplicity, and design—not as a hunt for small p-values."
  },
  "f10": {
    "overview": "Most omics software becomes easier once you realize that the central object is usually a numerical matrix plus metadata describing rows, columns, samples, cells, and derived results.",
    "plan": [
      {
        "time": "30 min",
        "task": "Learn rows, columns, indices, and matrix orientation."
      },
      {
        "time": "30 min",
        "task": "Learn sample/cell metadata and joins."
      },
      {
        "time": "30 min",
        "task": "Learn tidy tables and long versus wide formats."
      },
      {
        "time": "30 min",
        "task": "Learn sparse matrices and why single-cell data need them."
      },
      {
        "time": "45 min",
        "task": "Manipulate toy CSVs conceptually and in Python if available."
      }
    ],
    "sections": [
      {
        "title": "A matrix has two axes, and their meaning matters",
        "paragraphs": [
          "Bulk RNA-seq is commonly presented as genes × samples. Single-cell analysis objects such as AnnData conventionally store cells × genes in X. Other file formats may use a different orientation. Never assume—inspect dimensions and labels.",
          "If a matrix has 30,000 rows and 8 columns, it might be genes × samples. If it has 50,000 rows and 20,000 columns, it might be cells × genes. Dimensions provide clues but metadata confirms the interpretation."
        ]
      },
      {
        "title": "Metadata gives biological meaning to columns or rows",
        "paragraphs": [
          "A count matrix alone does not know which sample is TAC, sham, male, female, batch 1, or patient 14. That information belongs in metadata. In bulk data, sample metadata usually has one row per sample. In single-cell data, cell metadata has one row per cell and includes sample identity so cells remain traceable to biological replicates.",
          "The most dangerous join error is silently misaligning metadata rows with matrix columns. Use explicit identifiers rather than relying on accidental row order."
        ]
      },
      {
        "title": "Wide and long tables",
        "paragraphs": [
          "A wide expression table might have one column per sample. A long or tidy table might have columns gene, sample, and value, with one row per gene-sample pair. Different operations are easier in different representations.",
          "Visualization libraries often prefer long data because grouping variables are explicit columns."
        ],
        "table": {
          "headers": [
            "gene",
            "sample",
            "condition",
            "count"
          ],
          "rows": [
            [
              "Nppa",
              "sham_1",
              "sham",
              "20"
            ],
            [
              "Nppa",
              "tac_1",
              "TAC",
              "900"
            ],
            [
              "Col1a1",
              "sham_1",
              "sham",
              "100"
            ],
            [
              "Col1a1",
              "tac_1",
              "TAC",
              "2000"
            ]
          ]
        }
      },
      {
        "title": "Single-cell matrices are sparse",
        "paragraphs": [
          "A single-cell dataset can contain tens of thousands of cells and genes. Most cell-gene entries are zero, so storing every zero explicitly wastes memory. Sparse matrix formats store mainly non-zero values plus their coordinates.",
          "A sparse representation changes implementation details. Converting a huge sparse matrix to a dense array can crash a laptop without changing any biology."
        ]
      },
      {
        "title": "Data objects combine matrices and annotations",
        "paragraphs": [
          "AnnData stores X plus obs (cell metadata), var (gene metadata), layers (alternative matrices), obsm (embeddings), and other containers. Seurat objects play a similar role in R. These structures keep related data synchronized.",
          "A crucial habit is tracking which representation contains raw counts, normalized values, scaled values, or model outputs. Differential-expression tools often require specific inputs."
        ]
      }
    ],
    "worked": {
      "title": "Worked example: detect a metadata mismatch",
      "steps": [
        "Count matrix columns are S1, S2, S3, S4.",
        "Metadata rows are accidentally ordered S3, S1, S4, S2.",
        "If you attach conditions by row position rather than sample ID, every sample can receive the wrong label.",
        "A keyed join on sample_id exposes or prevents the mismatch."
      ],
      "result": "Identifiers are more trustworthy than row order."
    },
    "practice": [
      {
        "title": "Matrix audit",
        "instructions": [
          "Open practice/bulk_counts.csv and practice/bulk_metadata.csv.",
          "Write the dimension of each table.",
          "Identify the key used to connect them.",
          "Describe what one matrix cell means."
        ],
        "answer": "A count cell should mean the measured count for one gene in one sample; metadata connects sample IDs to condition/batch."
      },
      {
        "title": "Sparse reasoning",
        "instructions": [
          "Imagine 50,000 cells × 25,000 genes = 1.25 billion entries.",
          "If 95% are zeros, explain why sparse storage matters."
        ],
        "answer": "Sparse formats avoid storing most zero values explicitly, dramatically reducing memory."
      }
    ],
    "checks": [
      {
        "q": "What is the safest way to connect metadata to matrix columns?",
        "choices": [
          "Assume current row order is correct",
          "Match explicit sample identifiers",
          "Sort by condition and hope",
          "Use UMAP coordinates"
        ],
        "a": 1,
        "why": "Explicit keys make alignment testable and reproducible."
      }
    ],
    "terms": [
      "matrix",
      "row",
      "column",
      "dimension",
      "metadata",
      "key",
      "join",
      "wide format",
      "long format",
      "sparse matrix",
      "AnnData",
      "layer"
    ],
    "takeaway": "A matrix is only useful when you know exactly what each axis, identifier, and value represents and can connect it safely to metadata."
  },
  "f11": {
    "overview": "Every assay is an imperfect measurement process. Quality control is the practice of recognizing technical failure, bias, missingness, and artifacts before they are mistaken for biology.",
    "plan": [
      {
        "time": "30 min",
        "task": "Learn accuracy, precision, noise, bias, and artifacts."
      },
      {
        "time": "30 min",
        "task": "Learn missingness and detection limits."
      },
      {
        "time": "35 min",
        "task": "Learn sample-level and cell-level QC reasoning."
      },
      {
        "time": "30 min",
        "task": "Learn why thresholds must be contextual."
      },
      {
        "time": "30 min",
        "task": "Practice separating technical and biological explanations."
      }
    ],
    "sections": [
      {
        "title": "Noise and bias are different",
        "paragraphs": [
          "Random noise creates variability around a value. Systematic bias pushes measurements in a particular direction. More repeated measurement can reduce some random noise, but repeated measurement does not remove a systematic bias.",
          "For example, a protocol that undercaptures a cell type can systematically distort cell composition even if sequencing depth is very high."
        ]
      },
      {
        "title": "Technical artifacts can resemble biology",
        "paragraphs": [
          "Batch effects, ambient RNA, doublets, low-quality cells, PCR amplification, mapping bias, sample degradation, and instrument drift can all create patterns. Some artifacts align with biology by chance, making them especially dangerous.",
          "QC asks whether measurements behave as expected given the technology and tissue—not whether the plots look aesthetically clean."
        ]
      },
      {
        "title": "Missingness has mechanisms",
        "paragraphs": [
          "A missing proteomics value can mean the protein was truly absent, fell below detection, was lost during sample preparation, or failed identification. A zero in single-cell RNA data can mean no molecules were captured even if the gene is expressed at low level.",
          "Different mechanisms imply different treatments. Blindly replacing every missing value with zero can create artificial group differences."
        ]
      },
      {
        "title": "QC thresholds should follow distributions and biology",
        "paragraphs": [
          "Single-cell QC often examines total counts, genes detected, mitochondrial fraction, and doublet scores. But a threshold appropriate for blood cells may be inappropriate for cardiomyocytes, which have unusual size and mitochondrial content.",
          "Plot distributions by sample, inspect outliers, check known markers, and document decisions. QC is a biological modeling step."
        ]
      },
      {
        "title": "QC should happen at multiple levels",
        "paragraphs": [
          "Raw reads have sequencing quality metrics. Libraries have mapping rate, complexity, duplication, and coverage metrics. Samples have outlier patterns. Cells have per-cell metrics. Features have detection and annotation issues. A clean-looking final embedding cannot substitute for earlier QC."
        ]
      }
    ],
    "worked": {
      "title": "Worked example: a high-mitochondrial cluster",
      "steps": [
        "A cluster has high mitochondrial RNA fraction.",
        "Possibility 1: the cells are damaged and lost cytoplasmic RNA.",
        "Possibility 2: the cell type naturally has high mitochondrial content.",
        "Possibility 3: both are true in different subsets.",
        "Inspect sample distributions, cell-type markers, total RNA, and other QC features before applying a universal cutoff."
      ],
      "result": "A QC metric is evidence, not a verdict."
    },
    "practice": [
      {
        "title": "Threshold sensitivity",
        "instructions": [
          "Use Interactive Lab 4.",
          "Choose a strict mitochondrial threshold and record how many cells survive.",
          "Choose a lenient threshold and record the difference.",
          "Explain what biology could be lost by an overly strict rule."
        ],
        "answer": "The point is to see that filtering changes the dataset and can preferentially remove real cell types/states."
      },
      {
        "title": "Missing-value interpretation",
        "instructions": [
          "Write three possible reasons a protein is missing from a mass-spectrometry table.",
          "For each, state whether replacing it with zero would be defensible."
        ],
        "answer": "There is no universal answer; the missingness mechanism and quantification method matter."
      }
    ],
    "checks": [
      {
        "q": "What is the best definition of QC?",
        "choices": [
          "Removing every unusual sample",
          "Making UMAP clusters look clean",
          "Evaluating whether measurements are technically credible and appropriate for the biological question",
          "Choosing the strictest possible thresholds"
        ],
        "a": 2,
        "why": "QC is evidence-based evaluation of measurement quality and artifacts, not cosmetic cleanup."
      }
    ],
    "terms": [
      "noise",
      "bias",
      "artifact",
      "missingness",
      "detection limit",
      "ambient RNA",
      "doublet",
      "mapping rate",
      "library complexity",
      "QC threshold"
    ],
    "takeaway": "QC decisions alter the biological population you analyze. Treat thresholds as documented, testable decisions rather than universal constants."
  },
  "f12": {
    "overview": "Reproducibility means another analyst—and future you—can reconstruct what data, software, parameters, and decisions produced a result. Responsible handling also requires attention to privacy and data-access restrictions.",
    "plan": [
      {
        "time": "30 min",
        "task": "Learn reproducibility and provenance."
      },
      {
        "time": "30 min",
        "task": "Learn version control, environments, and immutable inputs."
      },
      {
        "time": "30 min",
        "task": "Learn patient privacy and controlled-access data basics."
      },
      {
        "time": "30 min",
        "task": "Create a reproducibility checklist for your projects."
      }
    ],
    "sections": [
      {
        "title": "Reproducibility is a chain of evidence",
        "paragraphs": [
          "A reproducible result has traceable inputs, code, software versions, parameters, metadata, and outputs. A notebook with hidden manual steps is not fully reproducible. A figure copied from an unknown intermediate file is difficult to audit.",
          "Provenance answers: where did this result come from? Good pipelines and project structures preserve that history."
        ]
      },
      {
        "title": "Raw data should be immutable",
        "paragraphs": [
          "Keep raw data read-only when possible. Transform it into processed outputs using scripts or pipelines. If a transformation changes, rerun it rather than editing the raw file in place.",
          "Version-control code and small configuration/metadata files. Do not commit very large sequencing files or credentials into Git."
        ]
      },
      {
        "title": "Software environments are part of the method",
        "paragraphs": [
          "Package versions can change defaults, file formats, and numerical behavior. Conda/Mamba environments, containers, lock files, and pipeline versions make software dependencies explicit.",
          "A publication-quality Methods section should be reconstructible from your environment and workflow records rather than memory."
        ]
      },
      {
        "title": "Human genomic data can be identifying",
        "paragraphs": [
          "Genomic and clinical data may be sensitive and subject to consent, institutional, legal, and repository restrictions. De-identifying names does not necessarily make genomic data anonymous.",
          "Do not upload controlled patient data, credentials, or private metadata to a public GitHub repository. Public repositories should contain code, documentation, synthetic/public example data, and appropriately shareable derived results."
        ]
      },
      {
        "title": "Make every output self-describing",
        "paragraphs": [
          "A result table should contain enough identifiers and comparison labels to interpret it later. Figures should record conditions, units, sample counts, and relevant processing. README files should state where data came from and what commands produce major outputs."
        ]
      }
    ],
    "worked": {
      "title": "Worked example: reproducible figure provenance",
      "steps": [
        "Figure 3 shows TAC versus sham fibroblast differential expression.",
        "The README links the figure to scripts/plot_fibroblast_de.py.",
        "The script reads results/fibroblast_de.csv, which is generated by a documented analysis command.",
        "The environment file records package versions, and metadata records the biological samples.",
        "A collaborator can now trace the figure back to the inputs and rerun it."
      ],
      "result": "Reproducibility is strongest when provenance is automatic rather than reconstructed after the fact."
    },
    "practice": [
      {
        "title": "Public-repo audit",
        "instructions": [
          "List files that are safe to publish: scripts, README, synthetic data, environment files.",
          "List files that may be unsafe: patient metadata, tokens, controlled data, raw private sequences.",
          "Create a .gitignore plan."
        ],
        "answer": "The exact rules depend on your institution and data-use agreements; when in doubt, do not publish sensitive material."
      }
    ],
    "checks": [
      {
        "q": "Which should never be committed to a public Git repository?",
        "choices": [
          "README.md",
          "analysis.py",
          "API token or patient-identifiable data",
          "environment.yml"
        ],
        "a": 2,
        "why": "Credentials and sensitive data can create security and privacy breaches."
      }
    ],
    "terms": [
      "reproducibility",
      "provenance",
      "immutable raw data",
      "environment",
      "container",
      "version control",
      "controlled-access data",
      "privacy",
      "README"
    ],
    "takeaway": "Your analysis is not only the final figure. It is the complete, auditable path from data and metadata through code and software to interpretation."
  },
  "f13": {
    "overview": "The PDF focuses on transcriptomics, chromatin accessibility, proteomics, and metabolomics. This lesson places them inside the larger omics landscape so you know what other modalities exist and when they become relevant.",
    "plan": [
      {
        "time": "30 min",
        "task": "Map major omics layers to biological questions."
      },
      {
        "time": "30 min",
        "task": "Learn genomics, methylation, and histone assays at a conceptual level."
      },
      {
        "time": "30 min",
        "task": "Learn CITE-seq, multiome, and spatial transcriptomics."
      },
      {
        "time": "30 min",
        "task": "Choose modalities for hypothetical research questions."
      }
    ],
    "sections": [
      {
        "title": "Different omics layers observe different parts of biology",
        "paragraphs": [
          "Genomics measures DNA sequence variation. Epigenomics measures regulatory features such as accessibility, methylation, or histone marks. Transcriptomics measures RNA. Proteomics measures proteins and potentially modifications. Metabolomics measures small molecules closer to biochemical state.",
          "No layer is inherently “best.” The correct modality depends on the question, timescale, tissue, design, and available material."
        ],
        "table": {
          "headers": [
            "Layer",
            "Typical measurement",
            "Example question"
          ],
          "rows": [
            [
              "Genomics",
              "DNA variants",
              "Is a variant associated with disease risk?"
            ],
            [
              "ATAC/epigenomics",
              "accessible regulatory DNA",
              "Which regulatory regions change in fibroblasts?"
            ],
            [
              "Transcriptomics",
              "RNA abundance",
              "Which gene programs change?"
            ],
            [
              "Proteomics",
              "protein abundance/modification",
              "Are pathway components or ECM proteins increased?"
            ],
            [
              "Metabolomics",
              "small molecules",
              "Has energy substrate usage shifted?"
            ],
            [
              "Spatial omics",
              "molecules + tissue position",
              "Where in the tissue does a program occur?"
            ]
          ]
        }
      },
      {
        "title": "Genomics and variant analysis",
        "paragraphs": [
          "Whole-genome and whole-exome sequencing focus on DNA variants rather than gene-expression abundance. Typical concepts include single-nucleotide variants, insertions/deletions, genotype, allele frequency, and variant annotation.",
          "This is a major field on its own. You do not need it before learning transcriptomics, but it becomes important for genetic disease, eQTL analysis, and genotype-to-phenotype questions."
        ]
      },
      {
        "title": "Other epigenomic assays",
        "paragraphs": [
          "DNA methylation assays measure chemical modification of cytosines. ChIP-seq and related methods measure protein-DNA association or histone modifications. Chromosome-conformation methods such as Hi-C measure physical contact patterns between genomic regions.",
          "These layers can help connect regulatory regions to genes or define chromatin states beyond accessibility alone."
        ]
      },
      {
        "title": "Multimodal single-cell assays",
        "paragraphs": [
          "CITE-seq combines single-cell RNA with antibody-derived measurements of surface proteins. Multiome assays can measure RNA and ATAC accessibility from the same cell or nucleus. Paired measurements reduce some ambiguity because modalities can be linked within the same biological unit.",
          "Methods such as totalVI, MultiVI, and WNN are designed around particular multimodal structures."
        ]
      },
      {
        "title": "Spatial omics preserves location",
        "paragraphs": [
          "Dissociated single-cell assays lose where each cell was located in the tissue. Spatial transcriptomics measures gene expression while retaining tissue coordinates, allowing questions about neighborhoods, gradients, scar borders, vasculature, and cell-cell proximity.",
          "Spatial resolution and sensitivity vary by technology; “spatial” can mean spots containing multiple cells or near-single-cell measurements depending on the platform."
        ]
      },
      {
        "title": "Choose modality from the causal layer you need to observe",
        "paragraphs": [
          "If the question is whether fibroblasts activate collagen transcription, RNA may be sufficient for a first answer. If you want upstream regulatory changes, ATAC can help. If you need actual ECM accumulation, proteomics or imaging may be more direct. If you need localization, use a spatial method.",
          "Multi-omics is most useful when additional layers answer a real mechanistic uncertainty—not simply because combining datasets sounds advanced."
        ]
      }
    ],
    "worked": {
      "title": "Worked example: choose assays for a fibrosis question",
      "steps": [
        "Question 1: Which cardiac cell type increases collagen transcripts after TAC? → single-cell/nucleus RNA-seq.",
        "Question 2: Which regulatory regions and TF programs activate in those fibroblasts? → scATAC or paired RNA+ATAC multiome.",
        "Question 3: Does collagen protein accumulate in tissue? → proteomics and/or imaging.",
        "Question 4: Where is the activated fibroblast state located relative to scar or vessels? → spatial transcriptomics/imaging."
      ],
      "result": "The assay follows the biological question and evidence gap."
    },
    "practice": [
      {
        "title": "Modality selection",
        "instructions": [
          "For each question, choose one primary modality and justify it: inherited risk variant; cell-type-specific inflammatory RNA program; protein phosphorylation; tissue metabolite shift; spatial scar-border program."
        ],
        "answer": "Reasonable answers: genomics; sc/snRNA-seq; phosphoproteomics; metabolomics; spatial transcriptomics."
      }
    ],
    "checks": [
      {
        "q": "Why use multi-omics?",
        "choices": [
          "Because more data are always better",
          "To observe complementary biological layers when they answer a concrete question",
          "To avoid experimental design",
          "To make UMAP prettier"
        ],
        "a": 1,
        "why": "Integration is useful when modalities provide complementary evidence or resolve an uncertainty."
      }
    ],
    "terms": [
      "genomics",
      "variant",
      "DNA methylation",
      "histone modification",
      "ChIP-seq",
      "Hi-C",
      "CITE-seq",
      "multiome",
      "spatial transcriptomics",
      "modality"
    ],
    "takeaway": "Choose omics modalities because they observe different biological layers; integrate them only when the added layer helps answer the question."
  }
};
