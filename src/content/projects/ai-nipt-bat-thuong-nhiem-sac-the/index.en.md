---
title: Estimating the probability of a confirmed trisomy after a high-risk NIPT result using AI
summary: This study aims to develop and calibrate a model that estimates, for each pregnancy with a high-risk NIPT result, the probability that amniotic-fluid testing will confirm trisomy 21, 18 or 13. Planned outputs include a research web application.
coverAlt: NIPT study overview showing trisomy confirmation, model development and internal validation, the prediction prototype and its intended use.
---

**Figure 1.** Study design for estimating the probability of trisomy confirmation after a high-risk NIPT result. The curves and individual pregnancy estimates are illustrative.

The study, *Development and calibration of an artificial intelligence model estimating the individualised probability of common abnormalities from high-risk NIPT results: a retrospective cohort study*, is a student research project funded by Hanoi Medical University. The project is scheduled to run for 12 months, from November 2026 to November 2027, at the Prenatal and Neonatal Screening and Diagnosis Centre, National Hospital of Obstetrics and Gynaecology.

## Background

Non-invasive prenatal testing (NIPT) detects approximately 99% of cases of trisomy 21. Following a high-risk screening result, chromosome analysis of amniotic fluid can confirm the finding. The estimated procedure-related risk of miscarriage from amniocentesis is approximately 0.3%.

Among pregnancies with the same “high risk” classification, the probability of a confirmed abnormality varies with the trisomy in question, the Z-score, the fetal fraction (FF) and the prior risk for the pregnancy. The performance estimates on NIPT reports are drawn primarily from international studies. In its review of the literature, the team identified no Vietnamese study that both developed such an individualised probability model and assessed its calibration in Vietnamese pregnancies.

## Aims

1. Describe amniotic-fluid karyotype results in pregnancies with a high-risk NIPT result for trisomy 21, 18 or 13.
2. Develop and calibrate an AI model that estimates the probability of confirmation for the specific trisomy identified by NIPT in each pregnancy.

## Data and methods

- **Study design.** The retrospective cohort will draw on prenatal diagnostic records from 2021–2025. The team will follow TRIPOD+AI guidance for study design and reporting and use PROBAST+AI to assess risk of bias.
- **Study population.** Eligible singleton pregnancies must have a high-risk NIPT result, quantitative Z-score and FF measurements, and an amniotic-fluid karyotype. The target sample size, calculated using Riley’s method, is at least 500 pregnancies.
- **Predictors.** The model will use the trisomy in question, Z-score, FF, maternal age, body mass index, gestational age at sampling and mode of conception. Ultrasound findings before amniocentesis include nuchal translucency, soft markers and structural anomalies.
- **Models.** The team will compare four approaches using the same internal validation procedure. These comprise Z-score bands from the literature, a minimal logistic regression model, penalised logistic regression with a spline for the Z-score, and machine learning methods (gradient boosting and random forests).
- **Evaluation.** The team will repeat the full analysis on at least 500 bootstrap samples. Model selection will prioritise calibration, the agreement between predicted probabilities and observed confirmation rates. The team will assess calibration using plots, the intercept and slope, and the integrated calibration index (ICI), then consider the Brier score and the area under the ROC curve (AUC).

## Expected outputs

- A prototype web application built with R Shiny. Given the trisomy in question, Z-score, FF and pregnancy characteristics, the application will estimate the probability of confirmation on amniotic-fluid testing and report an uncertainty range and limits of use. It will provide estimates only when all required inputs are present and within the evaluated range.
- One paper in a journal recognised by Vietnam’s State Council for Professorship and one conference presentation.
- A data extraction toolkit, a data dictionary and R code for reproducing the analysis.

## Ethics and scope of use

The study uses existing records and test results. It involves no patient contact or intervention in diagnosis or pregnancy decisions. The study may proceed only after approval by the Hanoi Medical University Ethics Committee for Biomedical Research and permission from the hospital to access patient records. The team will code and de-identify the data before analysis and publish only aggregate results.

The model and web application are for research use only. They are not in clinical use for counselling, cannot replace invasive diagnostic testing and must not be used to decide whether to perform amniocentesis. The model has not been evaluated for multiple pregnancies or mosaicism. External validation across multiple centres is required before clinical use can be considered.
