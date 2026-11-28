---
title: Deep Learning for Breast Lesion Classification and Region Localisation on Ultrasound
summary: This project develops a deep learning model to distinguish benign from malignant breast lesions on ultrasound. Highlighting the image regions that contribute to each prediction helps clinicians interpret the model’s output.
---

**Research Areas:** Artificial Intelligence in Oncology · Ultrasound Image Analysis · Interpretable Deep Learning

## Project Overview

This project examines two complementary outputs of a deep learning model for breast ultrasound: a benign or malignant classification and a visual indication of the image regions contributing to that prediction. Viewing the two together allows clinicians to compare the model’s prediction with the lesion features they see on the same image.

## Research Background

Ultrasound is commonly used in the initial assessment of breast lesions. Clinicians examine lesion morphology and its relationship to the surrounding tissue. Interpretation depends in part on the reader’s experience.

A classification label alone provides little information about where the model found evidence for its prediction. This raises a research question: do the image regions contributing to the classification correspond to the lesion identified by the clinician?

## Research Objectives

- Develop a deep learning model to help distinguish benign from malignant breast lesions on ultrasound.
- Highlight the image regions contributing to the model’s prediction in each case.
- Present the classification alongside this spatial information so clinicians can assess how well the prediction corresponds to the lesion on the image.

## Methodology

The model uses visual features learned from breast ultrasound data to classify lesions. For each prediction, it also highlights the image regions that contributed to the classification.

The two outputs are interpreted at the level of the individual image. The classification indicates which category the model assigns to the lesion. The visual output allows the reader to assess whether the highlighted region falls within the lesion, along its margin or in the surrounding tissue. This indication of where the model found predictive information is distinct from an anatomical delineation of the tumour.

## Research Outputs and Achievements

The team reported its approach in the paper *A Deep Learning Model to Support Classification and Lesion-Region Guidance of Breast Tumors on Ultrasound*. In 2026, the *Journal of Medical Research* at Hanoi Medical University accepted the paper for publication.

## Scientific and Clinical Significance

The project connects deep learning with the clinical interpretation of breast ultrasound. The ability to inspect the region associated with each prediction is particularly relevant to error analysis. Even when the classification is correct, researchers can examine whether the model relied on features of the lesion or on another part of the image.

This approach provides a basis for further studies comparing the regions used by the model with clinicians’ assessments. Its value as a diagnostic aid in practice requires dedicated clinical evaluation.
