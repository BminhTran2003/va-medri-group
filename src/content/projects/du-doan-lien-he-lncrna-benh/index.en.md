---
title: Predicting Long Non-Coding RNA–Disease Associations with Graph Deep Learning
summary: This project develops graph representation learning methods that integrate data from multiple sources to predict potential associations between long non-coding RNAs (lncRNAs) and diseases. These predictions can help researchers investigate molecular mechanisms of disease.
---

**Research Areas:** Computational Biology and Bioinformatics · Graph Representation Learning · RNA Biology

## Project Overview

Among the long non-coding RNAs (lncRNAs) that have yet to be studied in a particular disease, which warrant experimental investigation first? This project addresses that question through graph deep learning. The team uses known biological relationships to score lncRNA–disease pairs and rank candidates for experimental follow-up.

## Research Background

lncRNAs help regulate gene expression, and changes in their activity have been linked to a range of diseases, including cancer. Available data cover only a fraction of possible lncRNA–disease pairs. A pair may be absent from a database simply because it has yet to be studied. Selecting which pairs to investigate is therefore an important decision when experimental time and resources are limited.

Graphs place each candidate pair in a broader network of relationships. For example, two lncRNAs may be associated with similar microRNAs (miRNAs) or with diseases that share characteristics. These indirect connections provide evidence for assessing a pair with no recorded link. The project builds on Associate Professor Dang Hung Tran’s work on CFGANLDA, which combines collaborative filtering with a graph attention network. [CFGANLDA paper](https://doi.org/10.32604/cmc.2025.063228)

## Research Objectives

- Integrate information on lncRNAs, miRNAs and diseases to represent molecular associations and similarities in a graph.
- Investigate two approaches to learning representations for link prediction: multi-view integration using a variational graph model and dual-stream contrastive learning.
- Evaluate how well the models rank lncRNA–disease pairs on benchmark data to inform candidate selection for further study.

## Methodology

**Multi-view integration.** In the ACIIDS study, the team combined similarity networks for lncRNAs, miRNAs and diseases with known associations to construct a graph with several types of nodes and edges. Graph convolutional networks use attention to combine information across views. A variational graph autoencoder learns a representation of each node, and a prediction network uses these representations to score individual lncRNA–disease pairs.

**Dual-stream contrastive learning.** In the FJCAI study, the team explored how to learn graph representations by contrasting information from two streams. The resulting representations address the same ranking question: for a given disease, which lncRNAs have potential associations worth investigating first?

## Research Outputs and Achievements

- **ACIIDS 2026.** *A Variational Graph Neural Network with Multi-view Integration for Predicting LncRNA–Disease Associations* appeared in Springer’s *Communications in Computer and Information Science*, volume 2964, pages 355–369. On the primary benchmark dataset, the team reported an area under the ROC curve (AUC) of 0.9584 and an area under the precision–recall curve (AUPR) of 0.9590. These figures describe link prediction performance on the study dataset. [Springer publication](https://doi.org/10.1007/978-981-92-0068-9_24)
- **FJCAI 2026.** *Dual-Stream Contrastive Graph Representation Learning for lncRNA–Disease Association Prediction* describes the dual-stream approach and appeared in the proceedings of the *FISU Joint Conference on Artificial Intelligence*, pages 151–158. [FJCAI 2026 scientific programme](https://fjcai.vn/2026/programs/detailed-programs/index.html)

## Scientific and Clinical Significance

Ranking candidates narrows the experimental search space. For a disease of interest, researchers can select a small set of highly ranked lncRNAs, review the published evidence for each and decide which hypotheses warrant experimental follow-up.

A prediction score reflects patterns of association learned from the available data. Establishing that an lncRNA contributes to a disease mechanism requires independent biological evidence of its role. This distinction is central to interpreting the results in studies of disease mechanisms and precision medicine.
