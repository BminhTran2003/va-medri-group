---
title: AI-estimated individual probability of chromosomal abnormalities after a high-risk NIPT result
summary: Developing and calibrating an AI model that estimates, for each pregnancy with a high-risk NIPT result, the probability that amniocentesis confirms trisomy 21, 18 or 13, with a research web prototype.
---

Full title: *Development and calibration of an artificial intelligence model estimating the individualised probability of common abnormalities from high-risk NIPT results: a retrospective cohort study*. A student research project funded at institutional level by Hanoi Medical University, running for 12 months (November 2026 – November 2027) at the Prenatal and Neonatal Screening and Diagnosis Centre, National Hospital of Obstetrics and Gynaecology.

## Problem

Non-invasive prenatal testing (NIPT) detects about 99% of trisomy 21 cases, yet it remains a screening test: a high-risk result has to be confirmed by amniocentesis, which carries a procedure-related miscarriage risk of about 0.3%.

The report currently gives only a “high risk” label, while what a pregnant woman needs to know is the probability that the fetus actually has the trisomy. That probability varies with the trisomy type, the Z-score, the fetal fraction (FF) and her prior risk. The performance figures printed on reports mostly come from overseas literature, and among the studies the team reviewed, none has built and checked the calibration of an individualised probability model for Vietnamese pregnancies.

## Aims

1. Describe amniocentesis results in pregnancies with a high-risk NIPT result for the common abnormalities (T21, T18, T13).
2. Develop and calibrate an AI model that estimates the individualised probability of these abnormalities for each high-risk NIPT result.

## Data and methods

- **Design**: retrospective cohort of prenatal diagnosis records from 2021–2025, designed and reported following TRIPOD+AI and self-assessed with PROBAST+AI.
- **Population**: singleton pregnancies with a high-risk NIPT result, a quantitative Z-score and FF, and an amniotic-fluid karyotype. Target sample of at least 500 cases, sized with Riley’s method.
- **Predictors**: NIPT signal (trisomy type, Z-score, FF), pregnancy characteristics (maternal age, BMI, gestational age at sampling, mode of conception) and pre-procedure ultrasound (nuchal translucency, soft markers, structural anomalies).
- **Models**: four tiers compared under the same internal validation, from literature-based Z-score bands, a minimal logistic regression and a penalised logistic regression with a Z-score spline, to machine learning (gradient boosting, random forest).
- **Evaluation**: internal validation with at least 500 bootstrap resamples, repeating the whole pipeline each time. Model selection puts **calibration** first, meaning predicted probabilities must match observed confirmation rates (calibration plot, intercept, slope, ICI), followed by Brier score and AUC.

## Expected outputs

- A web prototype (R Shiny): enter the trisomy type, Z-score, FF and pregnancy details, and it returns the probability that amniocentesis confirms the trisomy flagged by NIPT, with an uncertainty range and usage limits. It refuses to return a result when required inputs are missing or outside the evaluated range.
- One paper in a journal recognised by Vietnam’s State Council for Professorship and one conference presentation.
- A data extraction toolkit, data dictionary and reproducible R analysis code.

## Scope of use and ethics

The study uses only existing records and test results; it involves no contact with patients and does not affect diagnosis or pregnancy decisions. It starts only after approval by the Hanoi Medical University Ethics Committee for Biomedical Research and permission from the hospital to access records. Data are coded and de-identified before analysis, and results are published only in aggregate.

The model and web app are for research only: they are not yet used in clinical counselling, do not replace invasive diagnosis and must not be used to decide on amniocentesis. They have not been evaluated for multiple pregnancies or mosaicism. Multi-centre external validation is the next step before any clinical use is considered.
