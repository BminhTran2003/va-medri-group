---
title: Multimodal AI for breast cancer receptor status
summary: A deep learning model that combines clinical data, histopathology images and gene expression to classify ER, PR and HER2 receptor status in breast cancer.
---

## Problem

ER, PR and HER2 receptor status are key biomarkers for characterising breast tumours and choosing a treatment plan.

## Approach

The team built a multimodal deep learning model that combines clinical data, histopathology images and gene expression to classify receptor status.

![Architecture of the multimodal multitask network that predicts ER, PR and HER2 status from gene expression, clinical data and whole-slide histopathology images](./kien-truc-mo-hinh.webp)

*Figure 1. Multimodal multitask network. (a) Gene expression, clinical data and whole-slide histopathology images (WSI) are encoded as tokens and fused with self-attention to predict ER, PR and HER2 jointly. (b) The WSI branch: tissue segmentation and tiling, a frozen UNI2-h encoder, a tile-token Transformer and gated-attention pooling.*

## Results

- The paper *A Multimodal Deep Learning Framework for Breast Cancer Receptor Status Prediction* in the IUKM 2026 proceedings, part of *Lecture Notes in Artificial Intelligence* (Springer).
- Third Prize at the Hanoi Medical University Young Scientists Conference and Second Prize at the Vietnamese Young Intellectuals Forum in Australia, 2026.
- Encouragement Award at the 23rd National Young Scientists Conference in Health Sciences, 2026.
- A manuscript evaluating the model across independent cohorts, posted on bioRxiv and under revision at *Scientific Reports*.
