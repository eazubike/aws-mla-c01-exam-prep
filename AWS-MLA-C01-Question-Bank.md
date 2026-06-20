# AWS Certified Machine Learning Engineer - Associate (MLA-C01)
# COMPLETE QUESTION BANK

---

## About This Question Bank

| Attribute | Details |
|-----------|---------|
| **Total Questions** | 200+ |
| **Organized By** | 4 Exam Domains |
| **Difficulty Levels** | Foundation (F), Intermediate (I), Advanced (A) |
| **Question Types** | Single-answer multiple choice, Multiple-response (select 2+) |
| **Target Exam** | AWS MLA-C01 |
| **Passing Score** | 720 / 1000 |
| **Exam Duration** | 170 minutes (65 scored questions) |

---

## Domain Distribution

| Domain | Weight | Questions in Bank |
|--------|--------|-------------------|
| D1: Data Preparation for Machine Learning | 28% | 56 |
| D2: ML Model Development | 26% | 52 |
| D3: Deployment and Orchestration of ML Workflows | 22% | 44 |
| D4: ML Solution Monitoring, Maintenance, and Security | 24% | 48 |
| **Total** | **100%** | **200** |

---

## Difficulty Legend

- **(F)** Foundation — Tests basic service knowledge and concepts
- **(I)** Intermediate — Tests application of services to scenarios
- **(A)** Advanced — Tests complex multi-service architectures and trade-offs

---


# DOMAIN 1: DATA PREPARATION FOR MACHINE LEARNING (28%)

## Topics Covered:
- Data ingestion and transformation (S3, Glue, EMR, Kinesis)
- Feature engineering and Feature Store
- Data quality and validation
- Data formats and optimization (Parquet, ORC, Avro)
- Handling imbalanced, missing, and noisy data
- Data labeling (SageMaker Ground Truth)
- Data splitting strategies
- SageMaker Data Wrangler and Processing

---

### D1-Q1 (I)

A data engineering team needs to build an automated data pipeline that ingests raw CSV files from multiple S3 buckets, applies schema validation, handles missing values, and outputs Parquet files optimized for ML training. The pipeline must run on a schedule and handle schema changes gracefully.

Which combination of AWS services provides the MOST operationally efficient solution?

**A.** Use AWS Glue Crawlers to detect schema changes, AWS Glue ETL jobs for transformation, and Amazon EventBridge for scheduling.

**B.** Use Amazon EMR with Apache Spark for transformation, Amazon S3 event notifications for triggering, and AWS Step Functions for orchestration.

**C.** Use AWS Lambda functions for transformation, Amazon SQS for queuing, and Amazon CloudWatch Events for scheduling.

**D.** Use Amazon Kinesis Data Firehose for ingestion, AWS Lambda for transformation, and Amazon Redshift for storage.

<details>
<summary>Answer</summary>

**Correct Answer: A**

AWS Glue Crawlers automatically detect and adapt to schema changes by updating the Glue Data Catalog. Glue ETL jobs handle transformations including missing value imputation and Parquet output natively. EventBridge provides serverless scheduling. This is the most operationally efficient (serverless, schema-aware).

- **B** EMR requires cluster management — less operationally efficient.
- **C** Lambda has 15-min timeout and 10GB memory limit — unsuitable for large-scale ETL.
- **D** Kinesis Firehose is for streaming, not batch CSV; Redshift isn't optimized for ML training data.
</details>

---

### D1-Q2 (I)

An ML engineer is using Amazon SageMaker Feature Store. The team has features computed from real-time user clickstream data and also needs those same features available for batch model training.

Which approach correctly implements this requirement?

**A.** Create an online feature group only and query it during both real-time inference and batch training.

**B.** Create an offline feature group only with automatic sync to S3, then load features from S3 for both use cases.

**C.** Create a feature group with both online and offline store enabled. Ingest features via the PutRecord API, which automatically syncs to the offline store.

**D.** Create separate online and offline feature groups with independent ingestion pipelines.

<details>
<summary>Answer</summary>

**Correct Answer: C**

SageMaker Feature Store allows a single feature group with both online and offline stores. PutRecord writes to the online store AND automatically syncs to the offline store (S3). This ensures consistency between training and inference (avoids training-serving skew).

- **A** Online-only doesn't retain historical data efficiently for batch training.
- **B** Offline-only has high latency, unsuitable for real-time inference.
- **D** Separate groups with independent pipelines introduce consistency risks.
</details>

---

### D1-Q3 (I)

A company has a dataset in S3 with 500 columns. An ML engineer needs to identify relevant features for a classification model, remove highly correlated features, and encode categorical variables.

Which AWS service provides the MOST integrated experience?

**A.** Amazon Athena with SQL queries, followed by AWS Glue for encoding.

**B.** Amazon SageMaker Data Wrangler for visual exploration, correlation analysis, and built-in transformations.

**C.** Amazon EMR with PySpark for distributed feature engineering.

**D.** AWS Lambda with pandas for feature selection and scikit-learn for encoding.

<details>
<summary>Answer</summary>

**Correct Answer: B**

SageMaker Data Wrangler provides a visual, low-code interface for data exploration and feature engineering with built-in analyses (correlation, target leakage, feature importance) and 300+ transformations (one-hot, ordinal, target encoding). Exports to SageMaker Pipeline.

- **A** Athena lacks ML-specific feature engineering capabilities.
- **C** EMR works but requires more code and cluster management.
- **D** Lambda's resource constraints make it unsuitable for large datasets.
</details>

---

### D1-Q4 (A)

An ML engineer receives daily data from 15 source systems in various formats (JSON, CSV, Avro). Data must be cataloged, deduplicated, and joined before training. Some sources have late-arriving data up to 48 hours after expected delivery.

How should the engineer handle data quality and late-arriving data?

**A.** Use AWS Glue DataBrew for data profiling, Glue bookmarks for incremental processing, and partition-based reprocessing for late-arriving data.

**B.** Use Amazon Kinesis Data Streams to buffer all data for 48 hours before processing.

**C.** Use AWS Glue ETL with bookmarks disabled, reprocessing the entire dataset daily.

**D.** Use SageMaker Processing jobs with custom scripts for deduplication.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Glue DataBrew provides data profiling/quality checks. Bookmarks enable incremental processing. Partition-based reprocessing (last 48 hours) handles late data without full reprocessing.

- **B** Kinesis is for streaming; 48-hour buffering is an anti-pattern for batch.
- **C** Full daily reprocessing is wasteful and doesn't scale.
- **D** SageMaker Processing lacks native cataloging, bookmarking, and data quality features.
</details>

---

### D1-Q5 (I)

A fraud detection model has training data with only 0.3% fraudulent transactions. The team needs to improve model performance on the minority class.

Which combination of techniques should be applied? (Select TWO)

**A.** Apply SMOTE using SageMaker Processing to generate synthetic fraud examples.

**B.** Randomly undersample the majority class to create a 50/50 distribution.

**C.** Use stratified sampling when splitting into train/validation/test sets.

**D.** Remove all duplicate transactions from the majority class.

**E.** Convert to unsupervised anomaly detection.

<details>
<summary>Answer</summary>

**Correct Answers: A, C**

- **A** SMOTE generates synthetic minority examples by interpolation — increases representation without duplication.
- **C** Stratified sampling maintains class proportions across splits.

- **B** 50/50 undersampling discards 99.7% of legitimate data.
- **D** Removing duplicates is arbitrary and doesn't address imbalance.
- **E** Changes the problem formulation entirely.
</details>

---

### D1-Q6 (I)

An ML engineer needs to join 200 million records from Amazon RDS MySQL with S3 data daily for training.

What is the MOST cost-effective approach?

**A.** Use AWS Glue JDBC connection to read from RDS and join with S3 data in a Glue ETL job.

**B.** Export RDS data to S3 using DMS, then use Athena for the join.

**C.** Use SageMaker Processing with a custom container connecting to RDS directly.

**D.** Replicate RDS to Redshift using DMS, then join in Redshift.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Glue natively supports JDBC connections to RDS and can join with S3 data serverlessly. No additional services or persistent infrastructure required.

- **B** DMS adds complexity and replication lag.
- **C** Direct RDS queries from SageMaker put load on production DB.
- **D** Maintaining Redshift for a daily join is expensive overkill.
</details>

---

### D1-Q7 (A)

An ML engineer must compute rolling 7-day aggregates (mean, std, count) for user activity data arriving in Kinesis Data Streams at 50,000 events/second.

Which architecture provides near-real-time computation with LEAST operational overhead?

**A.** Amazon Kinesis Data Analytics (Apache Flink) with sliding windows, writing to SageMaker Feature Store online store.

**B.** AWS Lambda consumers on Kinesis with DynamoDB for rolling state.

**C.** Buffer in S3 via Kinesis Firehose, then run hourly SageMaker Processing jobs.

**D.** Amazon EMR Streaming with Spark Structured Streaming.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Managed Apache Flink provides native windowed aggregations with built-in state management and exactly-once semantics. Fully managed with least operational overhead.

- **B** Lambda has concurrency/timeout limits at 50K events/sec; 7-day state in DynamoDB is complex.
- **C** Hourly processing isn't near-real-time.
- **D** EMR requires cluster management.
</details>

---


### D1-Q8 (F)

Which data format is MOST optimized for analytical ML workloads that require reading specific columns from large datasets?

**A.** CSV (Comma-Separated Values)

**B.** JSON (JavaScript Object Notation)

**C.** Apache Parquet

**D.** Apache Avro

<details>
<summary>Answer</summary>

**Correct Answer: C**

Apache Parquet is a columnar storage format that allows reading only required columns (column pruning), provides efficient compression per column, and supports predicate pushdown. This makes it ideal for ML workloads where you often select subsets of columns.

- **A** CSV is row-based — must read entire rows even when needing specific columns.
- **B** JSON is row-based and verbose, with no columnar optimization.
- **D** Avro is row-based (optimized for write-heavy/streaming workloads, not analytical reads).
</details>

---

### D1-Q9 (F)

An ML engineer needs to label 100,000 images for a computer vision model. The budget is limited but the engineer needs high-quality labels.

Which AWS service is designed for this use case?

**A.** Amazon Rekognition Custom Labels

**B.** Amazon SageMaker Ground Truth

**C.** Amazon Mechanical Turk directly

**D.** Amazon Comprehend

<details>
<summary>Answer</summary>

**Correct Answer: B**

SageMaker Ground Truth is purpose-built for data labeling. It supports image classification, object detection, semantic segmentation, and more. It uses active learning to reduce labeling costs by automatically labeling high-confidence examples and only sending uncertain ones to human annotators.

- **A** Rekognition Custom Labels trains models from labeled data but doesn't provide the labeling workflow.
- **C** Mechanical Turk is a component Ground Truth can use, but using it directly lacks the active learning, quality control, and workflow management.
- **D** Comprehend is for NLP tasks, not image labeling.
</details>

---

### D1-Q10 (I)

A dataset has 30% missing values in a numerical feature that is important for prediction. The missing values are NOT random — they tend to occur for high-income customers who skip optional survey questions.

Which imputation strategy is MOST appropriate?

**A.** Drop all rows with missing values.

**B.** Fill missing values with the column mean.

**C.** Use a model-based imputation (e.g., KNN or iterative imputer) that considers relationships with other features.

**D.** Fill missing values with zero.

<details>
<summary>Answer</summary>

**Correct Answer: C**

Since the data is Missing Not At Random (MNAR) — the missingness depends on the value itself (high-income customers) — simple statistics (mean, zero) would introduce bias. Model-based imputation uses relationships with other correlated features (e.g., education level, job title) to estimate the missing values more accurately while preserving the underlying distribution.

- **A** Dropping 30% of data loses too much information and introduces selection bias.
- **B** Mean imputation distorts the distribution and ignores the non-random pattern.
- **D** Zero imputation is arbitrary and introduces artificial signal.
</details>

---

### D1-Q11 (F)

What is the PRIMARY purpose of splitting data into training, validation, and test sets?

**A.** To reduce the total amount of data needed for training.

**B.** To evaluate model generalization and tune hyperparameters without data leakage.

**C.** To speed up training by using smaller datasets.

**D.** To create multiple copies of the data for redundancy.

<details>
<summary>Answer</summary>

**Correct Answer: B**

The three-way split serves distinct purposes: Training set trains the model, validation set tunes hyperparameters and prevents overfitting during development, and test set provides a final unbiased estimate of generalization performance. This separation prevents data leakage.

- **A** Splitting doesn't reduce data needs; it allocates existing data to different purposes.
- **C** Smaller training sets may actually slow convergence.
- **D** It's not about redundancy — each set serves a different evaluation purpose.
</details>

---

### D1-Q12 (I)

An ML engineer is building a training dataset from time-series data (stock prices). How should the data be split into training and test sets?

**A.** Random shuffle then split 80/20.

**B.** Chronological split — use earlier data for training and later data for testing.

**C.** Stratified split based on the target variable distribution.

**D.** K-fold cross-validation with random folds.

<details>
<summary>Answer</summary>

**Correct Answer: B**

For time-series data, chronological splitting is essential to avoid look-ahead bias (data leakage). The model must be trained on past data and evaluated on future data to simulate real-world usage. Random splitting would let the model "see" future patterns during training.

- **A** Random shuffle breaks temporal ordering, creating data leakage.
- **C** Stratified split is for classification balance, not temporal data.
- **D** Random k-fold also breaks temporal ordering.
</details>

---

### D1-Q13 (A)

A company collects sensor data from 10,000 IoT devices. Each device sends readings every second. The ML engineer needs to build features for predictive maintenance, including device-specific rolling statistics and cross-device anomaly indicators.

Which data preparation architecture handles this scale efficiently?

**A.** Ingest via Amazon Kinesis Data Streams → process with Amazon Kinesis Data Analytics (Flink) for per-device windowed features → write to SageMaker Feature Store → use Amazon Athena on the offline store for cross-device analysis.

**B.** Send all data directly to a single SageMaker Processing job running continuously.

**C.** Store all raw data in DynamoDB with per-device partition keys, then query for features at training time.

**D.** Use AWS IoT Core to route to S3, then run a daily Glue job for all feature computation.

<details>
<summary>Answer</summary>

**Correct Answer: A**

This architecture handles 10K events/sec with per-device state management in Flink (keyed by device ID), writes real-time features to Feature Store for inference, and uses the offline store with Athena for cross-device analytical queries during training. It separates real-time and batch concerns efficiently.

- **B** A single SageMaker Processing job can't handle continuous streaming ingestion.
- **C** DynamoDB at 10K writes/sec is expensive and not designed for analytical feature computation.
- **D** Daily Glue jobs don't provide real-time features needed for predictive maintenance alerts.
</details>

---

### D1-Q14 (F)

Which SageMaker Feature Store component provides sub-millisecond feature retrieval for real-time inference?

**A.** Offline store

**B.** Online store

**C.** Feature group metadata

**D.** Data Catalog integration

<details>
<summary>Answer</summary>

**Correct Answer: B**

The online store is an in-memory, low-latency store designed for real-time feature serving during inference. It provides single-digit millisecond lookups by record identifier.

- **A** The offline store is S3-based, designed for batch access with higher latency.
- **C** Metadata describes the feature group but doesn't serve feature values.
- **D** Data Catalog integration enables discoverability but not real-time serving.
</details>

---

### D1-Q15 (I)

An ML engineer discovers that a feature called "account_creation_date" is being used as-is (as a timestamp) in a model predicting customer lifetime value. The model has poor performance.

What feature engineering technique should the engineer apply?

**A.** Remove the feature entirely since dates can't be used in ML models.

**B.** Extract derived features such as account age in days, day of week created, month created, and time since last activity.

**C.** Convert the timestamp to a single integer (Unix epoch) and use it directly.

**D.** One-hot encode each unique date value.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Raw timestamps have limited predictive value because each is nearly unique. Extracting derived features (account age, day patterns, recency) creates meaningful signals that capture temporal patterns relevant to customer lifetime value.

- **A** Dates contain valuable information; they just need proper engineering.
- **C** Unix epoch is a large number with no cyclical meaning — "January 1" and "December 31" appear maximally different.
- **D** One-hot encoding dates creates extreme dimensionality with no generalization.
</details>

---

### D1-Q16 (I)

An ML engineer needs to process 50 TB of raw log data stored in S3 to extract features for model training. The processing involves complex aggregations and joins.

Which service is MOST cost-effective for this one-time processing job?

**A.** AWS Glue ETL job with G.2X workers.

**B.** Amazon EMR with spot instances running Apache Spark.

**C.** Amazon Athena with CTAS (CREATE TABLE AS SELECT) queries.

**D.** SageMaker Processing with ml.m5.24xlarge instances.

<details>
<summary>Answer</summary>

**Correct Answer: B**

For a one-time 50TB processing job with complex aggregations, EMR with spot instances provides the best cost-effectiveness. Spot instances can save 60-90% over on-demand pricing. EMR allows fine-tuning cluster size and Spark configurations for optimal performance on large datasets.

- **A** Glue is serverless but can be more expensive at this scale due to DPU pricing.
- **C** Athena charges per TB scanned ($5/TB) and complex joins may timeout or be slower.
- **D** SageMaker Processing is designed for ML data processing, not general-purpose big data ETL at this scale.
</details>

---

### D1-Q17 (A)

An ML engineer is building a feature pipeline. They need to ensure that the exact same feature transformations are applied during both training (batch) and inference (real-time) to prevent training-serving skew.

Which approach BEST ensures consistency?

**A.** Write transformation logic once in a SageMaker Processing script, export it as a SageMaker Inference Pipeline preprocessing container, and use the same container in both contexts.

**B.** Document the transformations and have separate teams implement them independently for training and inference.

**C.** Apply all transformations during training only; serve raw features at inference time.

**D.** Store pre-computed features for all possible inputs in a lookup table.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Using the same containerized transformation code for both training preprocessing and inference preprocessing guarantees identical feature computation. SageMaker Inference Pipelines natively support this pattern by chaining a preprocessing container with the model container.

- **B** Independent implementations inevitably diverge, causing training-serving skew.
- **C** Raw features at inference without transformation means the model receives different inputs than during training.
- **D** Pre-computing all possible inputs is infeasible for continuous features or combinatorial inputs.
</details>

---

### D1-Q18 (F)

What is the PRIMARY benefit of using Amazon SageMaker Ground Truth's automated labeling (active learning) feature?

**A.** It eliminates the need for any human labelers.

**B.** It reduces labeling costs by automatically labeling high-confidence samples and only sending uncertain ones to humans.

**C.** It guarantees 100% label accuracy.

**D.** It speeds up model training time.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Ground Truth's active learning trains a labeling model as human annotations come in. As confidence grows, it automatically labels easy examples and routes only uncertain ones to humans. This can reduce labeling costs by up to 70% while maintaining quality.

- **A** Human labelers are still needed for uncertain/ambiguous cases.
- **C** No system guarantees 100% accuracy; it maintains quality through consensus.
- **D** Active learning reduces labeling time/cost, not model training time.
</details>

---

### D1-Q19 (I)

A dataset contains a categorical feature "country" with 200 unique values. Most countries have thousands of samples, but 50 countries have fewer than 10 samples each.

Which encoding strategy is MOST appropriate for this feature?

**A.** One-hot encode all 200 countries.

**B.** Group rare countries (< 10 samples) into an "Other" category, then apply target encoding to the resulting groups.

**C.** Use label encoding (assign sequential integers) for all countries.

**D.** Remove the country feature entirely due to high cardinality.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Grouping rare categories prevents overfitting to sparse groups while retaining the geographic signal. Target encoding then maps each category to the mean of the target variable, creating a single informative numeric feature without the dimensionality explosion of one-hot encoding.

- **A** One-hot with 200 columns creates high dimensionality, and rare categories would have nearly zero-variance columns.
- **C** Label encoding implies ordinal relationships between countries that don't exist.
- **D** Removing the feature loses potentially valuable geographic information.
</details>

---

### D1-Q20 (A)

An ML engineer needs to create a training dataset by combining structured data from Amazon Redshift, semi-structured JSON logs from S3, and real-time features from a Kinesis stream. The combined dataset must be refreshed every 4 hours.

Which architecture provides the MOST automated and reliable solution?

**A.** Use AWS Glue ETL to extract from Redshift (via JDBC) and S3, use Kinesis Data Analytics to compute streaming features, land all results in S3, then use a Glue workflow triggered by EventBridge every 4 hours to combine them.

**B.** Use a single Lambda function triggered every 4 hours that queries all three sources.

**C.** Use SageMaker Notebooks scheduled via cron to run data combination scripts.

**D.** Manually export from each source and upload combined files to S3.

<details>
<summary>Answer</summary>

**Correct Answer: A**

This architecture uses the appropriate service for each data type: Glue for batch ETL from Redshift and S3 (with schema inference for JSON), Kinesis Data Analytics for streaming feature computation, and Glue Workflows with EventBridge scheduling for automated orchestration. Each component is serverless and managed.

- **B** Lambda's 15-min timeout and memory limits make it unsuitable for large-scale data combination.
- **C** Scheduled notebooks are fragile (single point of failure, no retry logic, no monitoring).
- **D** Manual processes don't meet automation requirements.
</details>

---


### D1-Q21 (F)

Which AWS service provides a serverless, interactive way to query data stored in S3 using standard SQL without provisioning infrastructure?

**A.** Amazon Redshift

**B.** Amazon Athena

**C.** Amazon RDS

**D.** AWS Glue ETL

<details>
<summary>Answer</summary>

**Correct Answer: B**

Amazon Athena is a serverless query service that analyzes data directly in S3 using SQL. No infrastructure to manage, pay-per-query ($5 per TB scanned). Supports Parquet, ORC, JSON, CSV.

- **A** Redshift requires cluster provisioning.
- **C** RDS is a relational database service, not an S3 query engine.
- **D** Glue ETL is for batch transformation jobs, not interactive SQL queries.
</details>

---

### D1-Q22 (I)

An ML engineer discovers that a numerical feature has extreme outliers (values 100x the median). These outliers represent legitimate but rare events. How should the engineer handle them?

**A.** Delete all outlier rows from the dataset.

**B.** Apply log transformation or winsorization to compress the extreme values while retaining the records.

**C.** Replace outliers with the mean value.

**D.** Leave the data as-is; ML models handle outliers automatically.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Log transformation compresses the scale of extreme values while preserving relative ordering. Winsorization clips values at a percentile threshold (e.g., 99th percentile). Both approaches retain the records (which are legitimate) while reducing the impact of extreme values on model training.

- **A** Deleting legitimate records loses information and biases the dataset.
- **C** Mean replacement destroys the signal that extreme values carry.
- **D** Many ML algorithms (e.g., linear models, neural networks) are sensitive to outliers; tree-based models are more robust but still benefit from transformation.
</details>

---

### D1-Q23 (A)

A company has a data lake with 500 TB of data across 2,000 tables. An ML engineer needs to find datasets relevant to a customer churn prediction model.

Which approach provides the MOST efficient data discovery?

**A.** Use AWS Glue Data Catalog with table properties and column-level comments, combined with AWS Lake Formation tag-based access control for ML-relevant datasets.

**B.** Search S3 prefixes by name to find relevant datasets.

**C.** Ask the data engineering team to manually identify relevant tables.

**D.** Run SELECT * queries on all 2,000 tables to inspect content.

<details>
<summary>Answer</summary>

**Correct Answer: A**

The Glue Data Catalog provides centralized metadata for all tables (schema, column types, descriptions, statistics). Lake Formation tags enable semantic classification ("ML-ready", "customer-data", "PII") for efficient discovery and governance. This combination allows searching by tags, schema similarity, or column names.

- **B** S3 prefix names are often cryptic and don't describe content semantics.
- **C** Manual identification doesn't scale with 2,000 tables.
- **D** Querying all tables is extremely slow and expensive at this scale.
</details>

---

### D1-Q24 (I)

An ML engineer is using SageMaker Data Wrangler and wants to detect features that might cause target leakage in a churn prediction model.

Which Data Wrangler analysis helps identify this issue?

**A.** Feature correlation matrix

**B.** Target leakage analysis

**C.** Quick model training

**D.** Data quality report

<details>
<summary>Answer</summary>

**Correct Answer: B**

SageMaker Data Wrangler provides a built-in Target Leakage analysis that uses predictive modeling to identify features with suspiciously high correlation with the target variable. It flags features that may contain information "from the future" that wouldn't be available at prediction time.

- **A** Correlation matrix shows feature-feature relationships, not specifically target leakage.
- **C** Quick model gives overall model feasibility but doesn't specifically flag leakage.
- **D** Data quality reports check for missing values, duplicates, and anomalies — not leakage.
</details>

---

### D1-Q25 (F)

What is data leakage in machine learning?

**A.** When training data is accidentally deleted from storage.

**B.** When information from outside the training set is used to create the model, giving unrealistically good performance.

**C.** When the model overfits to the training data.

**D.** When PII data is exposed to unauthorized users.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Data leakage occurs when information that would not be available at prediction time "leaks" into the training process. This gives unrealistically high metrics during development but poor real-world performance. Examples: using future data to predict past events, including the target variable (or a proxy) as a feature.

- **A** Data deletion is a data loss issue, not leakage.
- **C** Overfitting is a different problem (model memorization, not information contamination).
- **D** PII exposure is a security/privacy concern, not ML leakage.
</details>

---

### D1-Q26 (I)

An ML engineer has text data containing product reviews. Which NLP preprocessing steps should be applied before training a TF-IDF based model? (Select TWO)

**A.** Tokenization — splitting text into individual words/tokens.

**B.** Converting all images to grayscale.

**C.** Stopword removal — eliminating common words like "the", "is", "and".

**D.** Normalizing pixel values to [0,1].

**E.** Increasing the image resolution.

<details>
<summary>Answer</summary>

**Correct Answers: A, C**

- **A** Tokenization is the fundamental first step in NLP — breaking text into tokens that TF-IDF can count.
- **C** Stopword removal eliminates high-frequency words with low discriminative power, reducing noise in TF-IDF vectors.

- **B, D, E** These are image processing techniques, irrelevant to NLP/text data.
</details>

---

### D1-Q27 (A)

A healthcare ML engineer needs to create a training dataset from patient records stored across multiple hospitals. Each hospital stores data in different formats (HL7 FHIR, CSV exports, proprietary databases). Patient identifiers must be anonymized before training.

Which architecture addresses data harmonization AND privacy?

**A.** Use AWS Glue ETL with custom classifiers for each format, AWS Glue DataBrew for standardization and PII detection, and apply tokenization/hashing on patient identifiers before writing to the ML training bucket.

**B.** Copy all raw data into a single S3 bucket and let the model handle format differences.

**C.** Use Amazon Comprehend Medical to extract information, then store in a single format.

**D.** Ask all hospitals to convert to CSV format manually.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Glue's custom classifiers handle diverse formats (HL7 FHIR, CSV, etc.). DataBrew provides visual data profiling and built-in PII detection/transformation. Tokenization/hashing of patient IDs maintains linkability (for longitudinal analysis) while de-identifying individuals. This approach automates harmonization and ensures privacy compliance.

- **B** Models can't handle raw mixed formats; privacy isn't addressed.
- **C** Comprehend Medical extracts medical entities from text but doesn't solve data harmonization across structured formats.
- **D** Manual conversion is error-prone, expensive, and doesn't scale.
</details>

---

### D1-Q28 (I)

An ML engineer is building features from a dataset that contains both numerical and categorical columns. The categorical feature "product_category" has a natural hierarchy: Department → Category → Subcategory.

Which feature engineering approach BEST captures this hierarchical information?

**A.** One-hot encode only the most granular level (Subcategory).

**B.** Create separate features at each hierarchy level AND create interaction features combining levels (e.g., "Electronics_Laptops").

**C.** Use label encoding with random integer assignment.

**D.** Flatten the hierarchy into a single string and hash it.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Encoding at multiple levels captures both broad patterns (department-level trends) and specific patterns (subcategory-level). Interaction features preserve the hierarchical relationship, allowing the model to learn that "Electronics → Laptops" is different from "Office → Laptops" if such categories exist.

- **A** Using only the most granular level loses department-level patterns and increases sparsity.
- **C** Random integers imply false ordinal relationships.
- **D** Hashing loses the hierarchical structure entirely.
</details>

---

### D1-Q29 (F)

An ML engineer notices that two numerical features have very different scales: "age" ranges from 18–90 while "income" ranges from 20,000–500,000. Which technique addresses this for algorithms sensitive to feature scale?

**A.** Feature normalization (Min-Max scaling to [0,1]) or standardization (zero mean, unit variance).

**B.** Removing one of the features.

**C.** Rounding both features to the same number of decimal places.

**D.** Adding random noise to both features.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Feature scaling (normalization or standardization) brings all features to comparable ranges, which is essential for distance-based algorithms (KNN, SVM), gradient descent optimization (neural networks), and regularized models (L1/L2). Without scaling, "income" would dominate simply due to its larger magnitude.

- **B** Removing features loses information.
- **C** Rounding doesn't address the scale difference.
- **D** Random noise adds nothing meaningful and can hurt performance.
</details>

---

### D1-Q30 (I)

An ML engineer is working with a dataset where a feature called "zip_code" is stored as an integer (e.g., 10001, 90210). The model treats it as a continuous numerical variable.

What is the problem and how should it be fixed?

**A.** No problem — zip codes as integers work fine for ML models.

**B.** Zip codes are categorical (nominal) despite being numeric. They should be treated as categorical features using techniques like target encoding or embedding.

**C.** Zip codes should be normalized to [0,1] range.

**D.** Zip codes should be removed as they add no predictive value.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Zip codes are identifiers, not continuous values — zip 10002 is not "one more" than 10001 in any meaningful sense, and 50000 is not "five times" 10000 geographically. Treating them as continuous creates false numerical relationships. They should be encoded as categorical features (target encoding for high cardinality, or embedding for deep learning).

- **A** Treating zip codes as continuous creates meaningless arithmetic relationships.
- **C** Normalizing still treats them as continuous — just scaled.
- **D** Zip codes carry valuable geographic/demographic information.
</details>

---


### D1-Q31 (A)

A company ingests real-time clickstream data and also runs nightly batch ETL jobs. They want a unified data lake architecture where both real-time and batch data are queryable with consistent schema enforcement.

Which architecture implements this?

**A.** Use Apache Iceberg table format on S3 with AWS Glue Streaming ETL for real-time ingestion and Glue batch ETL for nightly jobs. Both write to the same Iceberg table with schema evolution support.

**B.** Maintain two separate S3 buckets — one for streaming, one for batch — and query them separately.

**C.** Use DynamoDB for real-time data and S3 for batch data with no integration.

**D.** Write all data to Amazon Redshift for unified access.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Apache Iceberg (supported natively by AWS Glue, Athena, and EMR) provides ACID transactions, schema evolution, and time-travel queries on S3 data lakes. Both streaming and batch ETL can write to the same Iceberg table with consistent schema enforcement. This provides a unified view without separate storage silos.

- **B** Separate buckets create data silos and complicate querying.
- **C** No integration means no unified analysis possible.
- **D** Redshift adds cost for persistent compute; a lake-house approach on S3 is more flexible.
</details>

---

### D1-Q32 (I)

An ML engineer needs to reduce the dimensionality of a dataset with 1,000 features before training. The engineer wants to retain 95% of the variance in the data.

Which technique should be applied?

**A.** Principal Component Analysis (PCA) configured to retain components explaining 95% of variance.

**B.** Randomly select 500 features.

**C.** Remove all features with any missing values.

**D.** Use LASSO regression to identify important features, then discard the rest.

<details>
<summary>Answer</summary>

**Correct Answer: A**

PCA transforms features into uncorrelated principal components ranked by variance explained. Configuring PCA to retain 95% of variance typically reduces dimensions significantly (e.g., 1,000 → 50-200 components) while preserving most information. SageMaker has a built-in PCA algorithm.

- **B** Random selection has no guarantee of retaining informative features.
- **C** Removing features with missing values may discard important predictors.
- **D** LASSO is valid for feature selection but requires a specific target variable and doesn't guarantee 95% variance retention.
</details>

---

### D1-Q33 (I)

An ML engineer is preparing image data for a convolutional neural network (CNN). The dataset contains 5,000 labeled images but the model is overfitting.

Which data preparation technique can help address the small dataset size?

**A.** Data augmentation — applying random rotations, flips, crops, and color jittering to create additional training examples.

**B.** Reducing image resolution to speed up training.

**C.** Converting images to grayscale to reduce input dimensionality.

**D.** Removing images that the model classifies incorrectly.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Data augmentation artificially increases the effective training set size by creating modified versions of existing images (rotation, flipping, cropping, brightness changes, etc.). This provides more diverse training examples, reducing overfitting and improving generalization — especially critical with only 5,000 images.

- **B** Lower resolution may help speed but doesn't address the limited data problem.
- **C** Grayscale reduces information and doesn't generate more training examples.
- **D** Removing misclassified images makes overfitting worse by removing challenging examples.
</details>

---

### D1-Q34 (F)

Which AWS service automatically discovers PII (personally identifiable information) in S3 data and can classify it by type (names, addresses, credit cards)?

**A.** Amazon Macie

**B.** AWS Config

**C.** Amazon Inspector

**D.** AWS Trusted Advisor

<details>
<summary>Answer</summary>

**Correct Answer: A**

Amazon Macie uses machine learning to automatically discover, classify, and protect sensitive data in S3. It identifies PII types including names, addresses, social security numbers, credit card numbers, and more. It provides dashboards and alerts for data security posture.

- **B** AWS Config tracks resource configuration changes, not data content.
- **C** Amazon Inspector assesses application security vulnerabilities.
- **D** Trusted Advisor provides recommendations for cost, security, and performance — not data classification.
</details>

---

### D1-Q35 (A)

An ML engineer is designing a feature engineering pipeline for a real-time fraud detection system. Features include: customer lifetime spending (aggregated from historical transactions), device fingerprint risk score (computed in real-time), and geographic distance from home (computed per transaction).

How should these features be organized in SageMaker Feature Store?

**A.** Create multiple feature groups: a "customer_profile" group (updated daily with lifetime stats), a "device_risk" group (updated in real-time), and compute geographic distance on-the-fly at inference time. Use the online store for real-time lookup and offline store for training.

**B.** Store all features in a single feature group updated in real-time.

**C.** Compute all features at inference time from raw data — don't use Feature Store.

**D.** Store only historical features; compute all real-time features in the inference container.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Different features have different freshness requirements and computation patterns. Separating them into logical feature groups allows:
- "customer_profile": Updated daily via batch job (lifetime spending changes slowly)
- "device_risk": Updated in real-time as new device signals arrive
- Geographic distance: Computed per-transaction (depends on current location, not storable)

The online store provides sub-ms lookup for pre-computed features at inference time.

- **B** A single group with all features means updating one feature requires writing all features — inefficient and costly.
- **C** Computing everything at inference time adds latency (especially lifetime aggregations over millions of transactions).
- **D** Missing real-time features in the store means the inference container must handle complex computation, adding latency.
</details>

---

### D1-Q36 (I)

An ML engineer is working with a multi-class classification dataset where one class represents 80% of samples, and the remaining 5 classes share the other 20%.

Which evaluation strategy during data preparation BEST ensures the model is evaluated fairly across all classes?

**A.** Use stratified k-fold cross-validation to ensure each fold maintains the class distribution.

**B.** Use random train-test split and evaluate using accuracy.

**C.** Train only on the majority class for faster training.

**D.** Merge all minority classes into a single "other" category.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Stratified k-fold ensures that each fold contains representative samples of all classes, even rare ones. This prevents situations where a fold might have zero samples of a minority class. Combined with class-aware metrics (macro F1, per-class recall), this provides fair evaluation.

- **B** Random splits may under-represent minority classes in folds; accuracy is dominated by the 80% majority class.
- **C** Training only on the majority class ignores all minority classes.
- **D** Merging classes loses the distinction between different minority categories.
</details>

---

### D1-Q37 (I)

An ML engineer needs to convert free-text "address" fields into structured features (city, state, zip code, country) for an ML model.

Which approach on AWS is MOST appropriate?

**A.** Use Amazon Comprehend for entity extraction to parse address components, then use AWS Glue for structured transformation.

**B.** Use regular expressions in a Lambda function.

**C.** Use Amazon Textract to extract addresses from the data.

**D.** Store the full address as a single text feature.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Amazon Comprehend can extract entities (locations, organizations, etc.) from text. For address parsing specifically, combining Comprehend's NER with custom pattern matching in Glue provides structured address components. This handles various address formats more robustly than rigid regex patterns.

- **B** Regular expressions are brittle with varied address formats (international addresses, abbreviations, typos).
- **C** Textract is for extracting text from documents/images, not parsing already-extracted text strings.
- **D** A single text feature loses the structured information needed for geographic analysis.
</details>

---

### D1-Q38 (F)

What is the PRIMARY advantage of storing ML training data in Apache Parquet format compared to CSV?

**A.** Parquet files are human-readable.

**B.** Parquet provides columnar storage with efficient compression, predicate pushdown, and column pruning — reducing I/O and storage costs.

**C.** Parquet supports real-time streaming ingestion.

**D.** Parquet files are smaller because they remove all metadata.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Parquet's columnar format enables: reading only needed columns (column pruning), skipping irrelevant row groups (predicate pushdown), and type-specific compression per column. This reduces S3 read costs, speeds up data loading, and reduces storage by 75%+ compared to CSV for typical ML datasets.

- **A** Parquet is binary, not human-readable (CSV is human-readable).
- **C** Parquet is for batch/analytical workloads, not streaming (Avro is better for streaming).
- **D** Parquet actually stores rich metadata (schema, statistics) — that's what enables predicate pushdown.
</details>

---

### D1-Q39 (A)

An ML engineer is processing a dataset with 50 million records in SageMaker Processing. The job runs on a single ml.m5.4xlarge instance and takes 8 hours. The engineer needs to reduce processing time to under 2 hours.

Which approach should the engineer take?

**A.** Configure the SageMaker Processing job with multiple instances (e.g., 4x ml.m5.4xlarge) using ShardedByS3Key distribution, where input data is automatically partitioned across instances.

**B.** Switch to a single ml.m5.24xlarge instance for more CPU and memory.

**C.** Reduce the dataset to 10 million records by random sampling.

**D.** Run the processing job in a SageMaker Notebook instance for faster access.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Processing supports distributed processing across multiple instances using ShardedByS3Key, which automatically distributes input files across instances. With 4 instances, the 8-hour job reduces to approximately 2 hours (near-linear scaling for embarrassingly parallel operations).

- **B** Vertical scaling has limits and may not provide a 4x speedup; horizontal scaling is more effective.
- **C** Reducing data loses information and changes model behavior.
- **D** Notebook instances are for development, not production processing, and don't provide additional compute.
</details>

---

### D1-Q40 (I)

An ML engineer needs to validate that incoming data matches expected schema and statistical properties before it's used for model retraining. If validation fails, the pipeline should halt.

Which AWS service provides native data validation capabilities within an ML pipeline?

**A.** SageMaker Pipelines with a Quality Check step using Data Quality baselines.

**B.** AWS Config rules.

**C.** Amazon GuardDuty.

**D.** Amazon CloudWatch anomaly detection.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Pipelines supports Quality Check steps that compare incoming data against a baseline (generated by Model Monitor). If data violates constraints (schema changes, distribution drift, missing values exceed threshold), the step fails and the pipeline halts, preventing retraining on bad data.

- **B** Config rules monitor AWS resource configurations, not data content/quality.
- **C** GuardDuty is for security threat detection.
- **D** CloudWatch anomaly detection monitors metrics, not data schema/quality validation.
</details>

---

### D1-Q41 (F)

An ML engineer is using Amazon SageMaker Processing. What is the PRIMARY purpose of this service?

**A.** To host ML models for real-time inference.

**B.** To run data preprocessing, postprocessing, and model evaluation workloads on managed infrastructure.

**C.** To automatically tune hyperparameters.

**D.** To label data using human annotators.

<details>
<summary>Answer</summary>

**Correct Answer: B**

SageMaker Processing provides managed infrastructure for running data processing workloads. You bring your own processing script (Python, Spark, etc.) and Processing provisions the compute, runs the job, and shuts down automatically. Common uses: feature engineering, data validation, model evaluation.

- **A** That's SageMaker Endpoints.
- **C** That's SageMaker Automatic Model Tuning (Hyperparameter Optimization).
- **D** That's SageMaker Ground Truth.
</details>

---

### D1-Q42 (I)

An ML engineer discovers that 15% of records in a dataset have duplicate customer IDs but different attribute values (e.g., different addresses for the same customer due to updates over time).

How should the engineer handle this for a customer churn prediction model?

**A.** Keep only the most recent record per customer (based on timestamp) and discard older records.

**B.** Delete all duplicate customer IDs regardless of recency.

**C.** Keep all records and treat them as independent observations.

**D.** Average all attribute values across duplicates.

<details>
<summary>Answer</summary>

**Correct Answer: A**

For churn prediction, the most recent customer state is most relevant for predicting future behavior. Keeping the latest record provides the current snapshot. Historical records could optionally be used to engineer "change" features (e.g., "number of address changes").

- **B** Deleting all duplicates might remove the only current record.
- **C** Treating duplicates as independent violates the i.i.d. assumption and gives some customers more weight.
- **D** Averaging addresses or categorical attributes is meaningless.
</details>

---

### D1-Q43 (A)

An ML engineer is building a feature engineering pipeline for a natural language processing model. The text data is multilingual (English, Spanish, French, German). The model must work across all languages.

Which approach provides the BEST multilingual feature representation?

**A.** Use a pre-trained multilingual embedding model (e.g., multilingual-e5 or SBERT multilingual) to generate dense vector representations that map semantically similar text across languages into the same embedding space.

**B.** Train separate TF-IDF vectorizers for each language.

**C.** Translate all text to English using Amazon Translate, then apply English NLP.

**D.** Use character-level n-grams as features.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Multilingual embedding models are pre-trained on parallel text across many languages and map semantically equivalent text into the same vector space regardless of language. This provides cross-lingual transfer — a model trained on English features can understand Spanish queries without translation.

- **B** Separate TF-IDF per language prevents cross-lingual learning and requires separate models.
- **C** Translation adds latency, cost, and potential quality loss (especially for domain-specific terms).
- **D** Character n-grams are language-agnostic but don't capture semantic meaning.
</details>

---

### D1-Q44 (I)

An ML engineer is preparing tabular data for an XGBoost model. The dataset has 100 features, some of which are highly correlated (Pearson correlation > 0.95).

Should the engineer remove correlated features before training XGBoost?

**A.** Yes — always remove highly correlated features before training any model.

**B.** Not necessarily — XGBoost (tree-based) is robust to correlated features. Remove only if training time or interpretability is a concern.

**C.** Yes — correlated features always cause overfitting.

**D.** No — add more correlated features to improve performance.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Tree-based models like XGBoost handle correlated features gracefully because they select the best split feature at each node, effectively choosing among correlated alternatives. Correlated features don't cause multicollinearity issues (a problem for linear models). However, removing them can: reduce training time, improve interpretability (SHAP values spread across correlated features), and reduce noise.

- **A** This is overly prescriptive — the impact depends on the algorithm.
- **C** Correlation doesn't directly cause overfitting in tree models.
- **D** Adding more correlated features adds noise without new information.
</details>

---

### D1-Q45 (F)

An ML engineer needs to convert a SageMaker Data Wrangler flow into an automated, repeatable pipeline.

What is the recommended export option?

**A.** Export to a Python script and run manually.

**B.** Export to a SageMaker Pipeline for automated, repeatable execution.

**C.** Export to a Jupyter notebook only.

**D.** Export to Amazon QuickSight for visualization.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Data Wrangler natively exports flows to SageMaker Pipelines, creating Processing steps that replicate the Data Wrangler transformations in an automated, schedulable pipeline with lineage tracking and integration with the broader MLOps workflow.

- **A** Manual Python scripts aren't automated or managed.
- **C** Notebooks are for development, not production automation.
- **D** QuickSight is for BI visualization, not data transformation pipelines.
</details>

---

### D1-Q46 (A)

An ML engineer needs to perform entity resolution — matching customer records across three different systems where names, addresses, and email formats differ slightly. The datasets contain 10 million records each.

Which approach on AWS is MOST scalable?

**A.** Use AWS Glue FindMatches ML transform, which uses machine learning to identify matching records even with differences in formatting, typos, and abbreviations.

**B.** Perform exact-match joins on email addresses using Athena.

**C.** Use a SageMaker notebook to compare all record pairs manually.

**D.** Export to Excel and use VLOOKUP for matching.

<details>
<summary>Answer</summary>

**Correct Answer: A**

AWS Glue FindMatches is a purpose-built ML transform for entity resolution (record deduplication and matching). It trains a model to identify matching records despite differences in formatting, spelling, abbreviations, and missing fields. It scales to billions of comparisons using blocking techniques to avoid N² complexity.

- **B** Exact-match misses variations in email formatting or typos.
- **C** 10M × 3 records = 30M records; manual comparison is impossible.
- **D** Excel can't handle 10 million records.
</details>

---

### D1-Q47 (I)

An ML engineer is ingesting streaming data from Amazon MSK (Managed Streaming for Apache Kafka) and needs to transform it before writing to S3 for model training.

Which approach provides serverless transformation of Kafka stream data?

**A.** Use AWS Glue Streaming ETL with a Kafka connection to consume from MSK, apply transformations, and write to S3 in Parquet format with micro-batch windowing.

**B.** Deploy custom Kafka consumers on EC2 instances.

**C.** Use Amazon Kinesis Data Firehose connected to MSK for direct S3 delivery with Lambda transformation.

**D.** Read from MSK using SageMaker Processing jobs.

<details>
<summary>Answer</summary>

**Correct Answer: A**

AWS Glue Streaming ETL natively supports Amazon MSK as a source. It provides serverless Spark-based streaming transformation with configurable micro-batch windows, automatic checkpointing, and native Parquet/S3 output. No infrastructure to manage.

- **B** EC2 consumers require server management, scaling, and failover configuration.
- **C** Kinesis Firehose can connect to MSK but Lambda transformation has size/time limits.
- **D** SageMaker Processing is for batch jobs, not continuous streaming consumption.
</details>

---

### D1-Q48 (F)

What does the term "feature drift" refer to in the context of ML data preparation?

**A.** When the statistical distribution of input features changes over time compared to the training data distribution.

**B.** When features are accidentally removed from the dataset.

**C.** When the model's weights change during inference.

**D.** When the training process takes too long.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Feature drift (also called data drift or covariate shift) occurs when the distribution of one or more input features changes over time. For example, if a model was trained on data where the average age was 35 but production data has an average age of 55. This can degrade model performance even if the model itself hasn't changed.

- **B** Feature removal is a schema change, not drift.
- **C** Model weights don't change during inference (they're fixed after training).
- **D** Training duration is unrelated to feature drift.
</details>

---

### D1-Q49 (I)

An ML engineer has a dataset with a "review_text" feature averaging 5,000 words per record. The engineer needs to create fixed-length numerical representations for input to a classification model.

Which approach creates the MOST semantically meaningful fixed-length representation?

**A.** Truncate to the first 512 tokens and use a pre-trained transformer model to generate sentence embeddings.

**B.** Count the number of characters in each review.

**C.** Use bag-of-words with a vocabulary limited to 100 words.

**D.** Hash the entire text into a single integer.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Transformer-based embeddings (e.g., from BERT, sentence-transformers) capture semantic meaning in dense vectors. While truncation loses some information from long texts, the 512-token window captures the most important content. Alternatively, the engineer could use chunking + mean pooling for longer texts.

- **B** Character count has almost no semantic information.
- **C** 100-word vocabulary loses most of the text's information.
- **D** A single hash integer has no semantic properties.
</details>

---

### D1-Q50 (A)

A company needs to build a data pipeline that handles both structured (RDS, Redshift) and unstructured (PDFs, images in S3) data sources for a multimodal ML model. The pipeline must extract text from PDFs, generate image descriptions, and combine everything with structured data.

Which architecture handles this multimodal data preparation?

**A.** Use Amazon Textract for PDF text extraction, Amazon Rekognition for image descriptions, then combine outputs with structured data from Glue ETL into a unified dataset in S3, orchestrated by Step Functions.

**B.** Use a single Glue ETL job to process all data types.

**C.** Store all data in DynamoDB for unified access.

**D.** Manually review all PDFs and images and type descriptions into a spreadsheet.

<details>
<summary>Answer</summary>

**Correct Answer: A**

This architecture uses the purpose-built service for each data type: Textract for document OCR and structure extraction, Rekognition for image analysis, and Glue for structured data ETL. Step Functions orchestrates the multi-step workflow with error handling and parallel processing.

- **B** Glue ETL doesn't natively process PDFs or images.
- **C** DynamoDB is a database, not a data processing service.
- **D** Manual processing doesn't scale and isn't automated.
</details>

---


### D1-Q51 (I)

An ML engineer is using Amazon SageMaker Data Wrangler to explore a dataset. They notice that a feature has a bimodal distribution (two peaks).

What does this likely indicate and how should it be handled?

**A.** The feature likely contains data from two distinct populations. The engineer should investigate whether to create a binary indicator feature for the two groups or split the dataset for separate models.

**B.** The data is corrupted and should be discarded.

**C.** The feature should be normalized to create a single-peak distribution.

**D.** This is normal and requires no action.

<details>
<summary>Answer</summary>

**Correct Answer: A**

A bimodal distribution often indicates two underlying populations mixed together (e.g., "transaction_amount" might be bimodal because of regular purchases vs. salary deposits). Creating a binary indicator or using mixture models can help the ML model distinguish between groups. Investigation is key before deciding on the approach.

- **B** Bimodal data isn't necessarily corrupted — it's informative.
- **C** Normalization changes the shape but doesn't address the underlying structure.
- **D** Ignoring this loses potentially valuable structural information.
</details>

---

### D1-Q52 (F)

Which SageMaker feature enables you to run Apache Spark jobs for distributed data processing within SageMaker?

**A.** SageMaker Processing with SparkML container

**B.** SageMaker Training Jobs

**C.** SageMaker Batch Transform

**D.** SageMaker Autopilot

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Processing supports Apache Spark through the pre-built SparkML container. This allows running distributed Spark jobs for data preprocessing without managing EMR clusters. It integrates with SageMaker Pipelines for automated execution.

- **B** Training Jobs are for model training, not general data processing.
- **C** Batch Transform is for inference on large datasets.
- **D** Autopilot is for automated model building, not data processing.
</details>

---

### D1-Q53 (A)

An ML engineer needs to ensure reproducibility of data preparation steps. Months later, they must be able to recreate the exact same training dataset from raw data.

Which practices ensure data preparation reproducibility? (Select TWO)

**A.** Version control all data transformation code in Git and tag releases.

**B.** Use SageMaker Pipelines with step caching and lineage tracking to record exact inputs, outputs, and code versions for each pipeline run.

**C.** Run transformations in interactive notebooks without saving outputs.

**D.** Store only final training data without documenting the transformation steps.

**E.** Use different random seeds each time for sampling.

<details>
<summary>Answer</summary>

**Correct Answers: A, B**

- **A** Version-controlled code ensures you can re-execute the exact same transformations.
- **B** SageMaker Pipelines lineage tracking records the complete provenance: input data versions, code versions, parameters, and output artifacts for each execution. Step caching also stores intermediate results.

- **C** Unsaved notebook sessions lose the transformation logic.
- **D** Without documentation, the process can't be reproduced.
- **E** Different random seeds produce different data splits/samples each time.
</details>

---

### D1-Q54 (I)

An ML engineer needs to handle a dataset where 40% of rows have at least one missing value across 30 features. Dropping incomplete rows would lose too much data.

Which SageMaker capability helps visualize and impute missing data interactively?

**A.** SageMaker Data Wrangler with its missing value analysis and built-in imputation transforms (mean, median, mode, custom value, or ML-based imputation).

**B.** SageMaker Autopilot.

**C.** SageMaker Debugger.

**D.** SageMaker Clarify.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Data Wrangler provides visual missing value analysis (which columns, what percentage, patterns) and multiple imputation strategies: statistical (mean, median, mode, constant), and advanced (KNN-based, ML-based). The interactive interface lets the engineer preview imputation results before applying.

- **B** Autopilot handles missing values automatically but doesn't provide interactive exploration.
- **C** Debugger monitors training, not data exploration.
- **D** Clarify is for bias detection and explainability, not missing data handling.
</details>

---

### D1-Q55 (I)

An ML engineer is building a feature pipeline and needs to ensure that no feature values exceed certain business rules (e.g., age must be 0-120, temperature must be -50 to 60°C).

Which data validation approach should be implemented?

**A.** Define constraint rules in Amazon Deequ (via AWS Glue) or SageMaker Model Monitor baselines, and validate incoming data against these constraints before pipeline continuation.

**B.** Trust that source systems always produce valid data.

**C.** Clip all values to the expected range without logging violations.

**D.** Only validate data after model training is complete.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Amazon Deequ (open-source data quality library integrated with Glue) allows defining explicit constraints (column ranges, uniqueness, completeness). SageMaker Model Monitor baselines also support constraint validation. Both log violations and can halt pipelines if critical constraints fail, providing data quality gates.

- **B** Source systems can have bugs, schema changes, or data corruption.
- **C** Silent clipping hides data quality issues from visibility.
- **D** Post-training validation wastes compute on potentially bad data.
</details>

---

### D1-Q56 (A)

An ML engineer manages a feature store for a financial services company. Different ML teams need access to different features based on their projects. Some features contain sensitive financial data subject to regulatory access controls.

How should feature access be governed?

**A.** Use AWS Lake Formation fine-grained access controls on the SageMaker Feature Store offline store (S3), combined with IAM policies restricting online store GetRecord API calls to authorized roles per feature group.

**B.** Give all ML teams full access to all features to maximize collaboration.

**C.** Create separate AWS accounts per team with no shared features.

**D.** Encrypt features and share the decryption key with all teams.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Lake Formation provides column-level and row-level security on the offline store data in S3 (queried via Athena/Glue). IAM policies can restrict which roles can call GetRecord on specific feature groups in the online store. This combination provides fine-grained, auditable access control aligned with regulatory requirements.

- **B** Full access violates least-privilege and regulatory requirements.
- **C** Separate accounts prevent beneficial feature sharing and create data silos.
- **D** Shared keys don't provide per-team access control or audit trails.
</details>

---



# DOMAIN 2: ML MODEL DEVELOPMENT (26%)

## Topics Covered:
- SageMaker built-in algorithms (XGBoost, BlazingText, Factorization Machines, etc.)
- Deep learning frameworks (TensorFlow, PyTorch, Hugging Face)
- Amazon Bedrock (foundation models, RAG, fine-tuning, continued pre-training)
- Hyperparameter tuning (Bayesian, Random, Hyperband)
- Model evaluation metrics (precision, recall, F1, AUC, RMSE)
- Transfer learning and fine-tuning
- Overfitting/underfitting and regularization
- SageMaker Autopilot and AutoML
- Distributed training (data parallel, model parallel)
- SageMaker Experiments and model comparison

---

### D2-Q1 (I)

A company wants to build a text classification model to categorize customer support tickets into 50 categories. They have 100,000 labeled examples and need high accuracy with fast development.

Which approach provides the BEST balance of accuracy and development speed?

**A.** Train a custom BERT model from scratch using SageMaker Training.

**B.** Fine-tune a pre-trained Hugging Face transformer model using the SageMaker Hugging Face estimator.

**C.** Use SageMaker BlazingText in supervised mode.

**D.** Use Amazon Comprehend custom classification.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Fine-tuning a pre-trained transformer leverages transfer learning for high accuracy. The SageMaker Hugging Face integration provides managed training, automatic model packaging, and easy deployment. With 100K samples across 50 classes, fine-tuning outperforms simpler approaches.

- **A** Training from scratch requires millions of examples and massive compute.
- **C** BlazingText uses Word2Vec/fastText — underperforms transformers on complex multi-class tasks.
- **D** Comprehend is simpler but offers less control over architecture and deployment.
</details>

---

### D2-Q2 (I)

An ML engineer is training a deep learning model on 2 TB of images with a single ml.p3.2xlarge. Training is too slow. How should they reduce training time while keeping costs reasonable?

**A.** Switch to an ml.p3.16xlarge instance.

**B.** Use SageMaker distributed data parallel library across 4 ml.p3.2xlarge instances.

**C.** Enable SageMaker Pipe Mode to reduce I/O bottleneck.

**D.** Use managed spot training with checkpointing.

<details>
<summary>Answer</summary>

**Correct Answer: B**

SageMaker distributed data parallel library scales training across multiple instances with near-linear efficiency via optimized all-reduce communication. 4 instances = ~4x speedup. It directly reduces training time.

- **A** p3.16xlarge is significantly more expensive and less flexible than multi-node scaling.
- **C** Pipe Mode helps I/O but doesn't address compute-bound bottleneck.
- **D** Spot training reduces cost, not training time (may increase it due to interruptions).
</details>

---

### D2-Q3 (F)

Which SageMaker built-in algorithm is specifically designed for recommendation systems with sparse user-item interaction data?

**A.** Neural Collaborative Filtering using a custom TensorFlow script.

**B.** Amazon SageMaker Factorization Machines.

**C.** Amazon SageMaker k-Nearest Neighbors (k-NN).

**D.** Amazon SageMaker Object2Vec.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Factorization Machines is designed for recommendation systems and click prediction. It efficiently handles sparse, high-dimensional data by learning pairwise feature interactions. Supports regression and binary classification.

- **A** Custom NCF works but isn't a "built-in" algorithm.
- **C** k-NN is for classification/regression by similarity, not collaborative filtering.
- **D** Object2Vec learns embeddings but isn't specifically optimized for recommendations.
</details>

---

### D2-Q4 (I)

An ML engineer is tuning 8 hyperparameters for an XGBoost model. Each job takes 30 minutes. Budget: 50 training jobs maximum.

Which tuning strategy MAXIMIZES model performance within the budget?

**A.** Random search with all 50 jobs in parallel.

**B.** Bayesian optimization with max 5 parallel jobs.

**C.** Grid search across all 8 hyperparameters.

**D.** Hyperband strategy with early stopping.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Bayesian optimization uses previous results to guide the search toward promising regions, making it more sample-efficient. Limiting parallelism to 5 ensures results inform the next batch.

- **A** Full parallel random search doesn't leverage information from prior trials.
- **C** Grid search with 8 params (even 3 values each = 6,561 combinations) far exceeds budget.
- **D** Hyperband works best for neural network training with epochs as the resource.
</details>

---

### D2-Q5 (I)

A company wants to build a QA system over 10,000 internal PDFs using Amazon Bedrock with RAG.

Which architecture correctly implements RAG?

**A.** Store all documents in the foundation model's context window.

**B.** Use Amazon Bedrock Knowledge Bases to chunk and embed documents into a vector store, then retrieve relevant chunks at query time.

**C.** Fine-tune the Bedrock model on all 10,000 documents.

**D.** Use Amazon Kendra to search and return full documents without a foundation model.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Bedrock Knowledge Bases implements RAG: chunk documents → generate embeddings → store in vector store → retrieve relevant chunks at query time → augment the prompt for grounded answers with citations.

- **A** 10,000 PDFs exceed any context window.
- **C** Fine-tuning is expensive, slow to update, and can hallucinate.
- **D** Kendra returns snippets but doesn't generate natural language answers.
</details>

---

### D2-Q6 (I)

A model has 98% training accuracy but 72% validation accuracy. The model is a 50-layer neural network.

Which techniques address this issue? (Select TWO)

**A.** Add dropout layers between dense layers.

**B.** Increase model complexity by adding more layers.

**C.** Apply L2 regularization (weight decay).

**D.** Increase the learning rate.

**E.** Remove the validation set.

<details>
<summary>Answer</summary>

**Correct Answers: A, C**

The 26-point gap indicates severe overfitting.
- **A** Dropout forces redundant representations, reducing co-adaptation.
- **C** L2 regularization penalizes large weights, encouraging simpler models.

- **B** More layers worsen overfitting.
- **D** Higher learning rate doesn't address overfitting.
- **E** Removing validation eliminates overfitting detection.
</details>

---

### D2-Q7 (F)

For a binary classification model predicting customer churn, the business wants to minimize false negatives (catch ALL churning customers).

Which metric should be primarily optimized?

**A.** Precision

**B.** F1 Score

**C.** Recall (Sensitivity)

**D.** Accuracy

<details>
<summary>Answer</summary>

**Correct Answer: C**

Recall = TP / (TP + FN). Maximizing recall minimizes false negatives — ensures the model catches most churning customers, even at the cost of some false positives.

- **A** Precision minimizes false positives (opposite priority).
- **B** F1 balances precision and recall equally.
- **D** Accuracy is misleading for imbalanced classes.
</details>

---

### D2-Q8 (I)

A company wants to customize a Bedrock foundation model to match their tone and domain terminology WITHOUT providing examples at inference time.

Which approach should they use?

**A.** Prompt engineering with few-shot examples in every request.

**B.** Continued pre-training on domain-specific unlabeled text.

**C.** Fine-tuning with labeled input-output pairs.

**D.** Using Guardrails for Amazon Bedrock.

<details>
<summary>Answer</summary>

**Correct Answer: C**

Fine-tuning with labeled pairs embeds desired behavior into model weights — no inference-time examples needed. The key constraint is "without providing examples at inference time."

- **A** Few-shot prompting requires examples at inference time (violates requirement).
- **B** Continued pre-training adds knowledge but doesn't train specific response style.
- **D** Guardrails filter content but don't customize generative style.
</details>

---

### D2-Q9 (F)

What is the PRIMARY purpose of a validation set in model development?

**A.** To train the model on more data.

**B.** To tune hyperparameters and make model selection decisions without biasing the final test evaluation.

**C.** To replace the test set.

**D.** To increase the training set size via data augmentation.

<details>
<summary>Answer</summary>

**Correct Answer: B**

The validation set serves as an unbiased proxy for model selection and hyperparameter tuning during development. Using it keeps the test set "unseen" for final performance estimation, preventing overfitting to the evaluation metric.

- **A** The validation set is NOT used for training.
- **C** Validation and test serve different purposes; one can't replace the other.
- **D** It's not augmented or added to training data.
</details>

---

### D2-Q10 (I)

An ML engineer needs to train a model for object detection in images. They have only 1,000 labeled images.

Which approach provides the BEST results with limited data?

**A.** Train a custom CNN from scratch with the 1,000 images.

**B.** Use transfer learning by fine-tuning a pre-trained model (e.g., ResNet or YOLO pre-trained on ImageNet/COCO) on the 1,000 labeled images.

**C.** Use SageMaker's built-in Image Classification algorithm in full training mode.

**D.** Generate synthetic images using random noise.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Transfer learning leverages features already learned from millions of images (ImageNet/COCO). Fine-tuning only the final layers on 1,000 domain-specific images achieves far better results than training from scratch. Pre-trained models already understand edges, textures, shapes, and objects.

- **A** 1,000 images is insufficient to train a CNN from scratch — severe overfitting.
- **C** Full training mode also requires much more data.
- **D** Random noise doesn't produce meaningful training examples.
</details>

---

### D2-Q11 (A)

An ML engineer is building a time-series forecasting model for retail demand prediction across 10,000 products. Each product has 3 years of daily sales data and multiple covariates (holidays, promotions, weather).

Which SageMaker approach is MOST appropriate?

**A.** Train individual ARIMA models per product using SageMaker Processing.

**B.** Use SageMaker DeepAR algorithm, which trains a single global model across all time series, sharing patterns while producing per-product forecasts.

**C.** Use SageMaker Linear Learner with lagged features.

**D.** Use SageMaker XGBoost treating each day as an independent row.

<details>
<summary>Answer</summary>

**Correct Answer: B**

DeepAR is purpose-built for this scenario: it trains one model on ALL related time series simultaneously, learning shared patterns (seasonality, holiday effects) while generating probabilistic forecasts per product. It handles covariates (promotions, weather) natively and produces confidence intervals.

- **A** 10,000 individual ARIMA models are expensive to maintain and can't learn shared patterns.
- **C** Linear Learner doesn't capture temporal dynamics natively.
- **D** XGBoost per-row ignores temporal ordering and autocorrelation.
</details>

---

### D2-Q12 (F)

What is the difference between model parallelism and data parallelism in distributed training?

**A.** Model parallelism splits the dataset across GPUs; data parallelism splits the model.

**B.** Data parallelism replicates the model on each GPU and splits data across them; model parallelism splits the model itself across GPUs when it's too large for one device.

**C.** They are the same technique with different names.

**D.** Model parallelism is for inference; data parallelism is for training.

<details>
<summary>Answer</summary>

**Correct Answer: B**

- **Data parallelism**: Each GPU holds a complete copy of the model but processes different data batches. Gradients are synchronized (all-reduce) across GPUs.
- **Model parallelism**: The model is split across GPUs (e.g., different layers on different GPUs) when the model is too large to fit in a single GPU's memory.

- **A** This reverses the definitions.
- **C** They're different strategies solving different problems.
- **D** Both are used during training.
</details>

---

### D2-Q13 (I)

An ML engineer wants to use Amazon SageMaker Autopilot to automatically build a model. The dataset has a clear target column and 100,000 rows.

Which statement about SageMaker Autopilot is CORRECT?

**A.** Autopilot only supports binary classification problems.

**B.** Autopilot automatically explores multiple algorithms, performs feature engineering, tunes hyperparameters, and generates ranked model candidates with explainability reports.

**C.** Autopilot requires you to specify the algorithm before running.

**D.** Autopilot can only produce one model candidate.

<details>
<summary>Answer</summary>

**Correct Answer: B**

SageMaker Autopilot is an AutoML service that: analyzes the dataset, selects problem type (classification, regression, time-series), tries multiple algorithms (XGBoost, linear, deep learning), performs automatic feature engineering, tunes hyperparameters, and produces a leaderboard of ranked model candidates with model explainability.

- **A** Autopilot supports binary/multi-class classification, regression, and time-series forecasting.
- **C** Algorithm selection is automatic.
- **D** It produces multiple candidates ranked by performance.
</details>

---

### D2-Q14 (A)

An ML engineer is fine-tuning a large language model (7B parameters) on Amazon SageMaker. The model doesn't fit in a single GPU's memory even during fine-tuning.

Which technique reduces memory requirements while preserving fine-tuning quality?

**A.** LoRA (Low-Rank Adaptation) — freeze the base model weights and train small low-rank adapter matrices, reducing trainable parameters by 99%+.

**B.** Train only the last layer of the model.

**C.** Reduce the training dataset to fit in memory.

**D.** Use CPU-only training to access more RAM.

<details>
<summary>Answer</summary>

**Correct Answer: A**

LoRA freezes all base model weights and injects small trainable low-rank matrices into attention layers. This reduces: trainable parameters (from billions to millions), optimizer state memory (only for adapter weights), and gradient memory. The result is near-full fine-tuning quality with dramatically less GPU memory.

- **B** Training only the last layer is too restrictive and loses most adaptation capability.
- **C** Dataset size doesn't determine model memory — the model parameters do.
- **D** CPU training is extremely slow for billions of parameters.
</details>

---

### D2-Q15 (F)

Which evaluation metric is MOST appropriate for a regression model predicting house prices?

**A.** Accuracy

**B.** Root Mean Squared Error (RMSE)

**C.** F1 Score

**D.** AUC-ROC

<details>
<summary>Answer</summary>

**Correct Answer: B**

RMSE measures the average magnitude of prediction errors in the same units as the target variable (dollars for house prices). It penalizes large errors more than small ones, which is appropriate for price prediction where large misses are more costly.

- **A** Accuracy is for classification (exact match), not regression.
- **C** F1 Score is for classification (precision/recall balance).
- **D** AUC-ROC is for binary classification (ranking positive vs negative).
</details>

---

### D2-Q16 (I)

An ML engineer is training an XGBoost model for fraud detection. The model achieves 99.5% accuracy but only 15% recall on the fraud class (0.5% of data).

What is the problem and how should it be addressed?

**A.** The model is underfitting — increase tree depth and number of estimators.

**B.** The model is biased toward the majority class. Adjust the scale_pos_weight parameter to the ratio of negative to positive samples, and optimize for recall or F1 instead of accuracy.

**C.** The model is overfitting — reduce tree depth.

**D.** The accuracy is already excellent; no changes needed.

<details>
<summary>Answer</summary>

**Correct Answer: B**

With 0.5% fraud rate, a model predicting "not fraud" for everything gets 99.5% accuracy but 0% recall. The 15% recall means the model catches very few fraud cases. Setting scale_pos_weight = (# negative samples / # positive samples) gives more weight to the minority class during training. Optimizing for recall or F1 instead of accuracy ensures the model learns to detect fraud.

- **A** Underfitting typically shows low training accuracy — not the case here.
- **C** The issue is class imbalance, not overfitting.
- **D** 15% recall means 85% of fraud is missed — unacceptable for fraud detection.
</details>

---

### D2-Q17 (I)

An ML engineer needs to choose between Amazon Bedrock continued pre-training and fine-tuning for their use case: a legal team needs the model to understand legal terminology and concepts (case law, statutes, legal principles).

Which customization method is MORE appropriate?

**A.** Fine-tuning with labeled input-output pairs of legal Q&A.

**B.** Continued pre-training on a large corpus of unlabeled legal documents (case law, statutes, contracts).

**C.** Prompt engineering only.

**D.** Building a custom model from scratch.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Continued pre-training exposes the model to domain-specific language patterns, terminology, and knowledge without requiring labeled data. For domain adaptation (understanding legal concepts), a large corpus of unlabeled legal text is ideal. This teaches the model the "language" of law.

Fine-tuning (A) would be appropriate later if specific output formats are needed, but the primary goal here is domain knowledge acquisition, which is continued pre-training's strength.

- **C** Prompt engineering can't teach new domain knowledge.
- **D** Building from scratch is unnecessary when adapting existing FMs.
</details>

---

### D2-Q18 (A)

An ML engineer is training a multi-label classification model (each item can belong to multiple categories simultaneously). The dataset has 20 possible labels per item.

Which loss function and activation function should be used in the output layer?

**A.** Softmax activation with categorical cross-entropy loss.

**B.** Sigmoid activation with binary cross-entropy loss (applied independently to each label).

**C.** ReLU activation with mean squared error loss.

**D.** Linear activation with hinge loss.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Multi-label classification requires independent probability estimates per label (an item can belong to 0, 1, or many classes). Sigmoid produces independent probabilities [0,1] per output neuron. Binary cross-entropy applied per label treats each as an independent binary decision.

- **A** Softmax forces probabilities to sum to 1 — appropriate for SINGLE-label (mutually exclusive) classification only.
- **C** ReLU + MSE is for regression tasks.
- **D** Hinge loss is for SVM-style binary classification.
</details>

---

### D2-Q19 (F)

What does the SageMaker built-in algorithm "BlazingText" provide?

**A.** Text classification and Word2Vec word embeddings with highly optimized training performance.

**B.** Image classification using CNNs.

**C.** Time-series forecasting.

**D.** Object detection in videos.

<details>
<summary>Answer</summary>

**Correct Answer: A**

BlazingText provides two modes: (1) Supervised text classification (similar to fastText) and (2) Unsupervised Word2Vec embeddings. It's optimized for speed — training on billions of words in minutes using GPU acceleration and multi-GPU support.

- **B** Image classification uses the SageMaker Image Classification algorithm.
- **C** Time-series uses DeepAR or related algorithms.
- **D** Object detection uses SageMaker Object Detection algorithm.
</details>

---

### D2-Q20 (I)

An ML engineer is evaluating a binary classification model using an ROC curve. The model achieves an AUC-ROC of 0.95.

What does this mean?

**A.** The model correctly classifies 95% of samples.

**B.** There is a 95% probability that the model ranks a randomly chosen positive example higher than a randomly chosen negative example.

**C.** The model's precision is 95%.

**D.** The model was trained for 95 epochs.

<details>
<summary>Answer</summary>

**Correct Answer: B**

AUC-ROC (Area Under the Receiver Operating Characteristic curve) represents the probability that the model scores a random positive instance higher than a random negative instance. AUC = 0.95 means excellent discrimination between classes across all classification thresholds. AUC = 1.0 is perfect; AUC = 0.5 is random.

- **A** That's accuracy, not AUC.
- **C** AUC and precision are different metrics.
- **D** AUC has no relation to training epochs.
</details>

---

### D2-Q21 (A)

A company is building a real-time content moderation system. They need to classify user-generated text into 5 categories (safe, violence, hate speech, sexual content, self-harm) with sub-100ms latency. They want the lowest development effort.

Which approach is BEST?

**A.** Fine-tune a BERT model on labeled moderation data and deploy on SageMaker.

**B.** Use Amazon Bedrock with prompt-based classification (zero-shot) for each incoming message.

**C.** Use Amazon Comprehend content moderation (custom classification) trained on labeled examples.

**D.** Build a rule-based keyword matching system.

<details>
<summary>Answer</summary>

**Correct Answer: C**

Amazon Comprehend custom classification requires minimal development effort (provide labeled data, API handles the rest), provides low latency for real-time classification, and is a managed service requiring no infrastructure management. It's purpose-built for text classification.

- **A** Fine-tuning BERT works but requires more development effort (model training, deployment, scaling).
- **B** Bedrock LLM calls have higher latency (1-5 seconds) and higher cost per classification than a purpose-built classifier.
- **D** Keywords can't understand context ("I'll kill it" positive vs. threat) — poor accuracy.
</details>

---

### D2-Q22 (I)

An ML engineer is training a neural network and observes that both training and validation loss remain high after many epochs. What does this indicate?

**A.** Overfitting — the model memorizes training data.

**B.** Underfitting — the model lacks capacity to learn the patterns in the data.

**C.** The model is perfectly calibrated.

**D.** The learning rate is too low.

<details>
<summary>Answer</summary>

**Correct Answer: B**

High loss on BOTH training and validation indicates underfitting — the model can't capture the underlying patterns. Solutions: increase model capacity (more layers/neurons), train longer, reduce regularization, add more informative features, or use a more expressive architecture.

- **A** Overfitting shows LOW training loss but HIGH validation loss.
- **C** High loss on both sets means poor performance, not calibration.
- **D** Low learning rate would cause slow convergence, but could eventually learn. If loss is STUCK high, it's more likely a capacity issue.
</details>

---

### D2-Q23 (F)

Which SageMaker built-in algorithm is designed for anomaly detection in numerical data using statistical patterns?

**A.** Random Cut Forest (RCF)

**B.** XGBoost

**C.** Linear Learner

**D.** Seq2Seq

<details>
<summary>Answer</summary>

**Correct Answer: A**

Random Cut Forest (RCF) is an unsupervised algorithm that assigns anomaly scores to data points based on how "isolated" they are in the feature space. It's designed for real-time anomaly detection on streaming or batch numerical data. No labels required.

- **B** XGBoost is supervised (requires labeled data).
- **C** Linear Learner is for classification/regression (supervised).
- **D** Seq2Seq is for sequence-to-sequence tasks like translation.
</details>

---

### D2-Q24 (A)

An ML engineer is building a model to predict equipment failure 48 hours in advance using sensor time-series data. The dataset contains mostly normal operation periods with rare failure events. The engineer wants both high precision (avoid false alarms) and high recall (catch actual failures).

Which modeling approach BEST addresses both requirements?

**A.** Train a supervised model (XGBoost or LSTM) with the class-imbalanced failure data, use SMOTE for the minority class, optimize for F1 score (which balances precision and recall), and apply a custom decision threshold tuned to the business cost of missed failures vs. false alarms.

**B.** Use SageMaker Random Cut Forest for unsupervised anomaly detection.

**C.** Train a binary classifier optimizing for accuracy only.

**D.** Use a simple threshold on individual sensor readings.

<details>
<summary>Answer</summary>

**Correct Answer: A**

This approach addresses all challenges: SMOTE handles class imbalance, F1 optimization balances precision/recall, and custom threshold tuning allows the business to explicitly set the precision-recall trade-off based on the cost of false alarms vs. missed failures. LSTM or XGBoost with lag features captures temporal patterns leading to failure.

- **B** RCF detects anomalies but doesn't predict future failures (48-hour lead time).
- **C** Accuracy is misleading for rare events.
- **D** Simple thresholds miss complex multi-sensor patterns preceding failure.
</details>

---

### D2-Q25 (I)

An ML engineer needs to train a custom PyTorch model on SageMaker. Which approach requires the LEAST code changes to their existing PyTorch training script?

**A.** Use the SageMaker PyTorch Estimator with a custom training script (Script Mode), where SageMaker handles infrastructure and the engineer provides standard PyTorch code with minor adaptations (reading from SM_CHANNEL_TRAINING, saving to SM_MODEL_DIR).

**B.** Rewrite the entire training script using the SageMaker SDK Python classes.

**C.** Build a custom Docker container from scratch with all dependencies.

**D.** Convert the PyTorch model to MXNet before training on SageMaker.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Script Mode (via PyTorch Estimator) requires minimal changes: read data from environment variable paths (SM_CHANNEL_TRAINING), save the trained model to SM_MODEL_DIR, and optionally parse hyperparameters from arguments. The rest of the PyTorch code (model definition, training loop, optimizer) remains unchanged.

- **B** No need to rewrite — Script Mode preserves existing code.
- **C** Custom containers are needed only for unusual dependencies not in the pre-built SageMaker PyTorch image.
- **D** Framework conversion is unnecessary and adds complexity.
</details>

---


### D2-Q26 (I)

An ML engineer is comparing two models: Model A has AUC-ROC of 0.92 and Model B has AUC-ROC of 0.88. However, Model B has significantly better precision-recall AUC (PR-AUC).

In which scenario should the engineer choose Model B?

**A.** When the dataset is balanced (50/50 class distribution).

**B.** When the dataset is highly imbalanced (e.g., 1% positive class) and performance on the positive class matters most.

**C.** When training speed is the priority.

**D.** Always choose higher ROC-AUC regardless.

<details>
<summary>Answer</summary>

**Correct Answer: B**

PR-AUC is more informative than ROC-AUC for highly imbalanced datasets. ROC-AUC can be misleadingly high because it includes True Negative Rate, which is easy to achieve with many negatives. PR-AUC focuses on precision and recall for the positive (minority) class, which is what matters when detecting rare events.

- **A** For balanced data, ROC-AUC is typically sufficient.
- **C** AUC metrics don't relate to training speed.
- **D** ROC-AUC alone can mask poor performance on the minority class.
</details>

---

### D2-Q27 (F)

What is early stopping in neural network training?

**A.** Stopping training after a fixed number of epochs regardless of performance.

**B.** Monitoring validation loss during training and stopping when it begins to increase (indicating overfitting), then restoring the best model weights.

**C.** Stopping training when the GPU runs out of memory.

**D.** Training for exactly one epoch.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Early stopping monitors validation performance during training. When validation loss stops improving (or starts increasing) for a specified number of epochs (patience), training is halted and the model with the best validation performance is restored. This prevents overfitting without requiring manual epoch tuning.

- **A** Fixed epochs may under-train or over-train.
- **C** Memory issues cause crashes, not intentional stopping.
- **D** One epoch is rarely sufficient for learning.
</details>

---

### D2-Q28 (I)

An ML engineer wants to quickly determine the feasibility of a classification task on a new dataset without spending time on manual feature engineering or algorithm selection.

Which SageMaker capability provides this with MINIMAL effort?

**A.** SageMaker Autopilot — provide the dataset and target column; it automatically explores algorithms, features, and hyperparameters.

**B.** SageMaker Studio Notebooks — manually try different algorithms.

**C.** SageMaker Ground Truth — label data manually.

**D.** SageMaker Neo — compile models for edge devices.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Autopilot requires only a dataset (CSV/Parquet) and target column name. It automatically: detects problem type, performs feature engineering, tries multiple algorithms (XGBoost, Linear Learner, Deep Learning), tunes hyperparameters, and provides a leaderboard with model explainability. Perfect for rapid feasibility assessment.

- **B** Manual exploration is time-consuming.
- **C** Ground Truth is for labeling, not modeling.
- **D** Neo is for model compilation/optimization, not model building.
</details>

---

### D2-Q29 (A)

An ML engineer is training a generative adversarial network (GAN) for synthetic data generation. The generator produces increasingly realistic outputs but then quality suddenly collapses (mode collapse).

Which technique helps address mode collapse?

**A.** Use Wasserstein loss (WGAN) with gradient penalty instead of standard GAN loss, which provides smoother gradients and more stable training dynamics.

**B.** Increase the batch size to 1.

**C.** Remove the discriminator from training.

**D.** Use only MSE loss for the generator.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Wasserstein GANs (WGAN) with gradient penalty address mode collapse by using the Earth Mover's distance as the loss metric, which provides meaningful gradients even when the generator's distribution is far from the real distribution. This prevents the discriminator from becoming too powerful (which causes vanishing gradients for the generator) and encourages diversity in generated outputs.

- **B** Batch size of 1 adds noise but doesn't address the fundamental instability.
- **C** Without a discriminator, there's no adversarial training signal.
- **D** MSE alone doesn't create adversarial training dynamics.
</details>

---

### D2-Q30 (F)

Which SageMaker built-in algorithm is designed for topic modeling — discovering abstract topics from a collection of documents?

**A.** Latent Dirichlet Allocation (LDA)

**B.** XGBoost

**C.** Image Classification

**D.** Linear Learner

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker's built-in LDA (Latent Dirichlet Allocation) is an unsupervised algorithm that discovers topics from a document corpus. Each document is represented as a mixture of topics, and each topic is a distribution over words. It's used for content categorization, recommendation, and document understanding.

- **B** XGBoost is supervised classification/regression.
- **C** Image Classification is for visual recognition tasks.
- **D** Linear Learner is for supervised prediction.
</details>

---

### D2-Q31 (I)

An ML engineer has a tabular dataset with 50 features. They want to use SageMaker's built-in algorithms for binary classification. The engineer values model interpretability.

Which built-in algorithm provides BOTH good performance and interpretability?

**A.** SageMaker XGBoost — provides feature importance scores, SHAP values, and strong performance on tabular data while remaining more interpretable than deep learning.

**B.** SageMaker Image Classification — best for all data types.

**C.** SageMaker Seq2Seq — handles any input format.

**D.** SageMaker IP Insights — designed for tabular classification.

<details>
<summary>Answer</summary>

**Correct Answer: A**

XGBoost is consistently top-performing on tabular data and provides built-in feature importance (gain, cover, frequency). When paired with SageMaker Clarify, SHAP values provide both global and local explanations. This balances accuracy with interpretability.

- **B** Image Classification is for image data, not tabular.
- **C** Seq2Seq is for sequence-to-sequence problems (translation, summarization).
- **D** IP Insights detects anomalous IP address usage patterns — very specific use case.
</details>

---

### D2-Q32 (I)

An ML engineer is using SageMaker Experiments to track model development. They've run 50 training jobs with different hyperparameters.

What does SageMaker Experiments provide that manual tracking does NOT?

**A.** Automatic logging of parameters, metrics, and artifacts with lineage tracking, visual comparison charts, and the ability to reproduce any previous experiment exactly.

**B.** Faster model training.

**C.** Automatic model deployment.

**D.** Free compute resources.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Experiments provides: structured experiment/run hierarchy, automatic parameter/metric/artifact logging, visual comparison across runs (charts, tables), lineage tracking (which data, code, and config produced each model), and reproducibility (re-run any experiment with stored configuration).

- **B** Experiments doesn't affect training speed.
- **C** Experiments tracks but doesn't auto-deploy (that's Model Registry + Pipelines).
- **D** Experiments is a tracking service, not a compute resource.
</details>

---

### D2-Q33 (A)

An ML engineer needs to train a model on a dataset too large to fit in memory on a single instance. The model itself is small (fits on one GPU), but the data is 500 GB.

Which SageMaker training input mode should be used?

**A.** File Mode — downloads the entire dataset to the instance's local storage before training begins.

**B.** Pipe Mode — streams data directly from S3 to the training algorithm without downloading, enabling training on datasets larger than instance storage.

**C.** FastFile Mode — provides random access to S3 data with POSIX file interface, streaming on demand without requiring full download.

**D.** Reduce the dataset size until it fits in memory.

<details>
<summary>Answer</summary>

**Correct Answer: C**

FastFile Mode (default in modern SageMaker) provides the best of both worlds: POSIX-compatible file access (algorithms read files normally) with on-demand streaming from S3. Data is fetched as needed without requiring full download, handling 500GB datasets on instances with less storage. It supports random access, unlike Pipe Mode.

- **A** File Mode requires sufficient local storage for the full dataset — 500GB may exceed instance storage.
- **B** Pipe Mode streams sequentially and requires algorithm-level support; not all frameworks support it natively.
- **D** Reducing data loses information.
</details>

---

### D2-Q34 (F)

What is the bias-variance tradeoff in machine learning?

**A.** The trade-off between model size and inference speed.

**B.** High bias means underfitting (model too simple); high variance means overfitting (model too complex). Optimal models balance both to minimize total error.

**C.** The trade-off between training cost and accuracy.

**D.** The trade-off between data quality and quantity.

<details>
<summary>Answer</summary>

**Correct Answer: B**

- **High bias (underfitting)**: Model makes strong assumptions, missing patterns → high error on BOTH training and test data.
- **High variance (overfitting)**: Model is too sensitive to training data, capturing noise → low training error but high test error.
- **Optimal**: Balance complexity to minimize total generalization error (bias² + variance).

- **A, C, D** These are practical trade-offs but not the bias-variance tradeoff concept.
</details>

---

### D2-Q35 (I)

An ML engineer is building a sentiment analysis model. They have 10,000 labeled reviews in English but need the model to work for French and German reviews as well (no labeled data in those languages).

Which approach enables cross-lingual transfer with MINIMAL additional labeled data?

**A.** Fine-tune a multilingual transformer model (e.g., XLM-RoBERTa) on the English labeled data. The multilingual pre-training enables zero-shot transfer to French and German.

**B.** Train separate models for each language from scratch.

**C.** Translate all English data to French and German, then train on all languages.

**D.** Use a TF-IDF model trained only on English.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Multilingual transformers (XLM-RoBERTa, mBERT) are pre-trained on 100+ languages simultaneously, creating shared cross-lingual representations. Fine-tuning on English labeled data transfers to other languages because similar sentiments map to similar embeddings regardless of language. This is "zero-shot cross-lingual transfer."

- **B** No labeled data available in those languages to train from scratch.
- **C** Translation is possible but adds cost, latency, and potential quality loss; less elegant than direct transfer.
- **D** TF-IDF vocabularies are language-specific with no cross-lingual capability.
</details>

---

### D2-Q36 (I)

An ML engineer is using SageMaker Automatic Model Tuning. They need to tune a continuous hyperparameter (learning_rate) between 0.0001 and 0.1.

Which scaling type should be specified for this parameter?

**A.** Linear scaling

**B.** Logarithmic scaling

**C.** Reverse logarithmic scaling

**D.** Auto scaling

<details>
<summary>Answer</summary>

**Correct Answer: B**

Learning rate values span multiple orders of magnitude (0.0001 to 0.1 = 1000x range). Logarithmic scaling samples uniformly on the log scale, giving equal probability to values like 0.001 and 0.01. Without log scaling, values would cluster near 0.1 and rarely explore small values like 0.0001.

- **A** Linear scaling would cluster samples in the upper range (0.05–0.1), underexploring small values.
- **C** Reverse log scaling explores the upper end more — opposite of what's needed.
- **D** SageMaker AMT requires explicit scaling specification.
</details>

---

### D2-Q37 (A)

An ML engineer is building a multi-modal model that takes both tabular data (customer features) and text data (customer reviews) as input to predict customer satisfaction.

Which SageMaker approach handles multi-modal input?

**A.** Use a custom training script that: encodes text with a pre-trained transformer → concatenates the text embedding with tabular features → feeds the combined representation into a classification head. Deploy as a custom inference container.

**B.** Train two completely separate models and average their predictions.

**C.** Convert text to numbers by counting characters and treat it as another tabular feature.

**D.** Use only the tabular data and ignore text.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Multi-modal models process each modality with appropriate encoders (transformers for text, dense layers for tabular) and combine representations (concatenation, attention, or cross-modal fusion) before a shared prediction head. Custom training scripts on SageMaker provide full flexibility for this architecture.

- **B** Averaging separate models loses cross-modal interactions (e.g., review sentiment modifying feature importance).
- **C** Character counts lose all semantic information from text.
- **D** Ignoring a data modality loses predictive signal.
</details>

---

### D2-Q38 (F)

What is gradient descent in the context of training neural networks?

**A.** An optimization algorithm that iteratively adjusts model weights in the direction that reduces the loss function, proportional to the negative gradient.

**B.** A data preprocessing technique.

**C.** A model architecture design pattern.

**D.** A method for selecting features.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Gradient descent computes the gradient (partial derivative) of the loss function with respect to each weight, then updates weights in the direction that minimizes loss: w_new = w_old - learning_rate × gradient. Variants include SGD (stochastic), mini-batch, Adam, and AdaGrad.

- **B, C, D** None of these describe an optimization algorithm.
</details>

---

### D2-Q39 (I)

An ML engineer has trained a SageMaker XGBoost model. They need to understand which features contribute most to individual predictions (not just global importance).

Which service provides this capability?

**A.** SageMaker Clarify with SHAP (SHapley Additive exPlanations) values.

**B.** SageMaker Debugger.

**C.** CloudWatch Logs.

**D.** SageMaker Model Monitor.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Clarify computes SHAP values that explain INDIVIDUAL predictions — showing how each feature pushed the prediction up or down for a specific input. This is local explainability. It also provides global feature importance by aggregating SHAP values across the dataset.

- **B** Debugger monitors training internals (gradients, weights) — not prediction explanations.
- **C** CloudWatch logs operational metrics, not ML explanations.
- **D** Model Monitor detects drift, not explanations.
</details>

---

### D2-Q40 (A)

An ML engineer needs to train a model that achieves state-of-the-art performance on a tabular dataset with 1 million rows and 200 features. Recent research shows that deep learning approaches for tabular data (TabNet, FT-Transformer) can compete with XGBoost.

When should the engineer prefer gradient boosting (XGBoost) over deep learning for tabular data?

**A.** When the dataset is relatively small (< 10K rows) or medium-sized, when training time/cost matters, when interpretability is required, or when there are many heterogeneous features (mixed types). XGBoost typically wins or ties on most tabular benchmarks with less tuning.

**B.** Never — deep learning always outperforms on tabular data.

**C.** Only when GPU instances are unavailable.

**D.** Only for binary classification tasks.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Extensive benchmarks show XGBoost/LightGBM remain competitive or superior on tabular data, especially with: limited data, mixed feature types, when fast iteration matters, and when interpretability is needed. Deep learning for tabular data (TabNet, FT-Transformer) can win on very large datasets with homogeneous features but requires more tuning and compute.

- **B** XGBoost still dominates most tabular benchmarks.
- **C** XGBoost trains efficiently on CPUs.
- **D** XGBoost handles regression, multi-class, ranking, and more.
</details>

---

### D2-Q41 (I)

An ML engineer is using Amazon Bedrock and needs to choose between Claude, Titan, and Llama models for a summarization task.

What is the BEST approach for model selection?

**A.** Always use the largest available model for best quality.

**B.** Use Amazon Bedrock's model evaluation feature to compare models on your specific dataset with relevant metrics (ROUGE, coherence, faithfulness), then select based on quality, latency, and cost trade-offs.

**C.** Select the cheapest model regardless of quality.

**D.** Use all models simultaneously and return the first response.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Amazon Bedrock model evaluation allows comparing multiple foundation models on your specific use case with automatic and human evaluation metrics. This data-driven approach considers the quality-latency-cost tradeoff specific to your summarization requirements rather than assumptions about model size.

- **A** Larger models aren't always better for specific tasks and cost more.
- **C** Cheapest may not meet quality requirements.
- **D** Running all models is wasteful and adds complexity.
</details>

---

### D2-Q42 (F)

What is the purpose of a learning rate schedule in neural network training?

**A.** To dynamically adjust the learning rate during training — typically starting high for fast initial progress and decreasing over time for fine-grained convergence near the optimum.

**B.** To set the number of training epochs.

**C.** To determine the batch size.

**D.** To select which features to use.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Learning rate schedules (step decay, cosine annealing, warmup + decay) adjust the learning rate during training. High initial rates enable fast exploration; lower rates later enable precise convergence. This often improves final model quality compared to a constant rate.

- **B** Epochs are a separate hyperparameter.
- **C** Batch size is a separate hyperparameter.
- **D** Feature selection is a data preparation task.
</details>

---

### D2-Q43 (I)

An ML engineer trains a model and evaluates it on a holdout test set. The model performs well. However, when deployed to production, performance is significantly worse.

What is the MOST likely cause?

**A.** The test set is not representative of production data (distribution mismatch between test/train data and real-world data).

**B.** The model weights changed after deployment.

**C.** The test set was too large.

**D.** The production hardware is different.

<details>
<summary>Answer</summary>

**Correct Answer: A**

If test performance is good but production performance is poor, the test set likely doesn't represent real production data. Causes include: test data from a different time period, different geographic distribution, different user segments, or data leakage in the test set that doesn't exist in production.

- **B** Model weights are fixed after training (frozen during inference).
- **C** Larger test sets give more reliable estimates, not worse ones.
- **D** Hardware differences might affect speed but not prediction quality (assuming correct setup).
</details>

---

### D2-Q44 (A)

An ML engineer needs to build a model that provides calibrated probability estimates (not just class predictions). The business uses the probability directly for risk scoring.

Which approach ensures well-calibrated probabilities?

**A.** Train a gradient boosting model (XGBoost) and apply post-hoc calibration using Platt scaling (logistic regression on model outputs) or isotonic regression, validated with a calibration curve (reliability diagram).

**B.** Use the raw sigmoid output — it's always calibrated.

**C.** Round probabilities to 0 or 1.

**D.** Use accuracy as the calibration metric.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Most ML models (including XGBoost, neural networks) produce scores that aren't inherently well-calibrated. Post-hoc calibration methods (Platt scaling, isotonic regression, temperature scaling) transform raw scores into proper probabilities. A calibration curve (predicted probability vs. actual frequency) verifies calibration quality. Well-calibrated means: if the model outputs 0.7, approximately 70% of those cases should be positive.

- **B** Sigmoid outputs are often poorly calibrated — overconfident or underconfident.
- **C** Rounding destroys probability information.
- **D** Accuracy doesn't measure calibration (a model can be accurate but poorly calibrated).
</details>

---

### D2-Q45 (I)

An ML engineer is deciding between SageMaker's built-in XGBoost and bringing a custom XGBoost implementation.

When should the engineer prefer the SageMaker built-in version?

**A.** When they need distributed training across multiple instances, managed hyperparameter tuning integration, and optimized container performance without custom Docker builds.

**B.** Only when using the SageMaker console (not SDK).

**C.** Only for datasets smaller than 1 GB.

**D.** When they don't need GPU support.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker's built-in XGBoost provides: distributed training across multiple instances (automatic data partitioning), native integration with SageMaker HPO, optimized container with performance tuning, CSV/RecordIO/Parquet input support, and no Docker management. Choose BYOC (bring your own container) only when needing specific custom dependencies.

- **B** Built-in algorithms work with SDK, console, and Pipelines.
- **C** Built-in XGBoost handles datasets of any size (distributed across instances).
- **D** Built-in SageMaker XGBoost supports both CPU and GPU training.
</details>

---

### D2-Q46 (F)

What is k-fold cross-validation?

**A.** Splitting data into k equal parts, training on k-1 parts and validating on the remaining 1, rotating through all k combinations, then averaging the results.

**B.** Training k different models on the same data.

**C.** Using k features for training.

**D.** Training for k epochs.

<details>
<summary>Answer</summary>

**Correct Answer: A**

K-fold cross-validation provides a robust performance estimate by: dividing data into k folds, training k separate models (each using a different fold as validation), and averaging all k performance scores. This reduces variance in the performance estimate compared to a single train/test split, especially with limited data.

- **B** K-fold trains k models, but each on different data partitions — not the same data.
- **C** k refers to folds, not features.
- **D** k refers to data partitions, not training epochs.
</details>

---

### D2-Q47 (I)

An ML engineer is fine-tuning a pre-trained BERT model for text classification. Which layers should be frozen vs. trained for BEST results with limited labeled data (1,000 examples)?

**A.** Freeze ALL layers and only add/train a new classification head.

**B.** Freeze early transformer layers (which learn general language features), unfreeze later layers and the classification head, and use a low learning rate for unfrozen pre-trained layers.

**C.** Unfreeze all layers and train with a high learning rate.

**D.** Remove all pre-trained layers and train new ones.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Discriminative fine-tuning with gradual unfreezing is the recommended approach for limited data: early layers capture universal language features (grammar, syntax) that transfer well — freezing them prevents catastrophic forgetting. Later layers capture more task-specific semantics — unfreezing them with a low learning rate allows adaptation to the target task.

- **A** Only training the head may be insufficient for domain-specific adaptation.
- **C** High learning rate on all layers causes catastrophic forgetting (destroying pre-trained knowledge).
- **D** Removing pre-trained layers discards all transfer learning benefits.
</details>

---

### D2-Q48 (A)

An ML engineer needs to detect near-duplicate images in a dataset of 10 million product images for data deduplication before training.

Which approach is MOST scalable?

**A.** Compute image embeddings using a pre-trained CNN (ResNet) on SageMaker Processing, store embeddings in a vector database, then use approximate nearest neighbor search to find pairs above a similarity threshold.

**B.** Compare every pair of images pixel-by-pixel using a Lambda function.

**C.** Use file hash (MD5) to detect exact duplicates only.

**D.** Manually inspect all 10 million images.

<details>
<summary>Answer</summary>

**Correct Answer: A**

CNN embeddings capture visual semantics — near-duplicate images (different sizes, crops, compressions) will have similar embeddings. Approximate nearest neighbor (ANN) search algorithms (FAISS, ScaNN) scale to millions of vectors efficiently. SageMaker Processing provides the compute for embedding generation at scale.

- **B** 10M × 10M pixel comparisons = 10^14 operations — computationally impossible.
- **C** MD5 only catches byte-identical files — misses resized/cropped/re-compressed duplicates.
- **D** Manual inspection of 10M images is not feasible.
</details>

---

### D2-Q49 (I)

An ML engineer is using Amazon Bedrock to generate responses for a customer service chatbot. Users sometimes try to manipulate the model with adversarial prompts (prompt injection).

Which approach provides defense against prompt injection?

**A.** Use Amazon Bedrock Guardrails to define input filters that detect and block prompt injection attempts before they reach the model.

**B.** Trust that the foundation model won't follow malicious instructions.

**C.** Increase the model temperature to produce more random outputs.

**D.** Use a smaller model that's less capable of following instructions.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Bedrock Guardrails provides input filtering that can detect prompt injection patterns (attempts to override system prompts, extract internal instructions, or redirect model behavior). It evaluates incoming messages before they reach the model and blocks suspicious inputs.

- **B** Foundation models can be susceptible to carefully crafted injection attacks.
- **C** Higher temperature doesn't prevent following injected instructions.
- **D** Smaller models may be less capable overall, harming legitimate use cases.
</details>

---

### D2-Q50 (F)

What is the difference between batch normalization and layer normalization in deep learning?

**A.** Batch normalization normalizes across the batch dimension (statistics computed per feature across the batch); layer normalization normalizes across the feature dimension (statistics computed per sample across all features).

**B.** They are identical techniques.

**C.** Batch normalization is only for CNNs; layer normalization is only for RNNs.

**D.** Neither affects training dynamics.

<details>
<summary>Answer</summary>

**Correct Answer: A**

- **Batch norm**: Computes mean/variance per feature ACROSS the batch. Works well with large batches (CNNs). Depends on batch statistics (problematic with small batches or sequence models).
- **Layer norm**: Computes mean/variance per sample ACROSS features. Independent of batch size. Standard in transformers/RNNs.

- **B** They compute statistics across different dimensions.
- **C** Both can be used in various architectures, though preferences exist.
- **D** Both significantly stabilize and accelerate training.
</details>

---

### D2-Q51 (I)

An ML engineer wants to use SageMaker's built-in K-Nearest Neighbors (k-NN) algorithm. The dataset has 100 features.

What is important to do BEFORE training the k-NN model?

**A.** Apply feature scaling (normalization/standardization) to ensure all features contribute equally to distance calculations, since k-NN is distance-based.

**B.** Convert all features to categorical.

**C.** Remove half the features randomly.

**D.** Apply feature scaling only to the target variable.

<details>
<summary>Answer</summary>

**Correct Answer: A**

k-NN computes distances between points. Without scaling, features with larger ranges (e.g., income: 20K-500K) dominate distance calculations over features with smaller ranges (e.g., age: 18-90). Normalization or standardization ensures all features contribute proportionally.

- **B** k-NN works with numerical features for distance computation.
- **C** Random removal loses information with no benefit.
- **D** The target variable isn't used in distance calculations.
</details>

---

### D2-Q52 (A)

An ML engineer is training a model for autonomous driving that must make correct predictions even in rare edge cases (e.g., emergency vehicles, construction zones). The training data has very few examples of these scenarios.

Which training strategy BEST handles rare but critical scenarios?

**A.** Use focal loss (which down-weights easy examples and up-weights hard/rare examples) combined with hard example mining, synthetic data generation for edge cases, and curriculum learning that gradually introduces more difficult examples.

**B.** Oversample the entire dataset equally.

**C.** Train only on the rare cases, ignoring common scenarios.

**D.** Rely on the model to learn rare cases from few examples without intervention.

<details>
<summary>Answer</summary>

**Correct Answer: A**

This multi-strategy approach addresses rare critical scenarios:
- **Focal loss**: Reduces loss for well-classified (common) examples, focusing training on hard cases.
- **Hard example mining**: Identifies and oversamples examples the model currently misclassifies.
- **Synthetic data**: Domain randomization and simulation generate diverse rare scenarios.
- **Curriculum learning**: Gradual difficulty increase prevents the model from being overwhelmed.

- **B** Equal oversampling doesn't prioritize critical scenarios.
- **C** Ignoring common cases would break normal driving scenarios.
- **D** Few examples are insufficient for safety-critical decisions.
</details>

---



# DOMAIN 3: DEPLOYMENT AND ORCHESTRATION OF ML WORKFLOWS (22%)

## Topics Covered:
- SageMaker Endpoints (real-time, serverless, async, batch transform)
- SageMaker Pipelines and ML workflow orchestration
- CI/CD for ML (MLOps)
- Model deployment strategies (canary, blue/green, A/B testing)
- Multi-model and multi-container endpoints
- SageMaker Inference Pipeline
- Large Model Inference (LMI) and tensor parallelism
- Model optimization (Neo, quantization)
- Auto Scaling for endpoints
- Containerization and custom inference
- Step Functions and EventBridge integration
- SageMaker Model Registry

---

### D3-Q1 (I)

A company needs a real-time ML endpoint with p99 latency under 100ms. Traffic ranges from 1,000 req/s at peak to 50 req/s off-peak. They want to minimize costs.

Which deployment configuration is MOST appropriate?

**A.** SageMaker real-time endpoint with a fixed ml.c5.xlarge instance.

**B.** SageMaker real-time endpoint with Application Auto Scaling using target tracking on InvocationsPerInstance.

**C.** SageMaker Serverless Inference endpoint.

**D.** SageMaker Batch Transform scheduled every minute.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Auto Scaling dynamically adjusts capacity: scales out during peak (1,000 req/s) and scales in during off-peak (50 req/s), minimizing costs while maintaining low latency.

- **A** Fixed instance over-provisions during off-peak or under-provisions during peak.
- **C** Serverless has cold-start latency that can exceed 100ms, violating p99 requirement.
- **D** Batch Transform is for offline processing, not real-time.
</details>

---


### D3-Q2 (A)

An ML engineer needs to implement CI/CD for ML. When a model passes quality gates (accuracy > 90%, latency < 50ms), it should auto-deploy to production with a canary strategy.

Which architecture implements this?

**A.** SageMaker Model Registry for versioning, SageMaker Pipelines for training/evaluation, and a Lambda triggered by model approval to update the endpoint with canary traffic-shifting.

**B.** CodePipeline with CodeBuild to train and deploy directly to an endpoint.

**C.** SageMaker Pipelines with manual approval and 100% instant traffic shift.

**D.** Step Functions with models stored in ECR, deployed via CloudFormation.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Model Registry provides versioning with approval status. Pipelines automates train → evaluate → register with quality gates. EventBridge + Lambda triggers canary deployment (10% → 100%) upon approval.

- **B** Lacks ML-specific quality gates and canary deployment.
- **C** Manual approval isn't automatic; 100% shift isn't canary.
- **D** Models belong in S3 (not ECR); CloudFormation isn't standard for canary endpoint deploys.
</details>

---

### D3-Q3 (I)

An ML engineer trained a TensorFlow model taking 200ms per prediction. It needs to be under 50ms.

Which optimizations should be applied? (Select TWO)

**A.** Compile with SageMaker Neo for target hardware.

**B.** Increase instance type to more CPU cores.

**C.** Apply quantization (FP32 → INT8).

**D.** Enable model caching in ElastiCache.

**E.** Retrain with more epochs.

<details>
<summary>Answer</summary>

**Correct Answers: A, C**

- **A** Neo compiles to optimized machine code with graph optimizations and operator fusion (2-4x speedup).
- **C** Quantization reduces model size 4x and speeds inference on supported hardware.

- **B** More hardware doesn't optimize the model and increases cost.
- **D** ElastiCache caches repeated predictions but doesn't speed novel inferences.
- **E** More epochs affect accuracy, not inference latency.
</details>

---

### D3-Q4 (I)

Multiple ML models share preprocessing. An engineer needs them behind a single endpoint with content-based routing.

Which SageMaker pattern should be used?

**A.** Multi-Model Endpoint (MME) with dynamic model loading.

**B.** Inference Pipeline with serial containers.

**C.** Multi-Container Endpoint with direct invocation.

**D.** Separate endpoints behind an Application Load Balancer.

<details>
<summary>Answer</summary>

**Correct Answer: C**

Multi-Container Endpoints host multiple containers on one endpoint. The client specifies which container to invoke via the TargetContainerHostname header. Ideal for different model types with content-based routing.

- **A** MME is for thousands of SIMILAR models (same framework) loaded dynamically.
- **B** Inference Pipeline chains containers serially, not selectively.
- **D** Separate endpoints don't share infrastructure.
</details>

---

### D3-Q5 (I)

An ML engineer needs an end-to-end pipeline with preprocessing, training, tuning, evaluation, and conditional registration (only if accuracy > threshold).

Which service provides native support with conditional logic?

**A.** AWS Step Functions with Lambda steps.

**B.** Amazon SageMaker Pipelines with condition steps.

**C.** Apache Airflow on MWAA with SageMaker operators.

**D.** AWS CodePipeline with manual approval.

<details>
<summary>Answer</summary>

**Correct Answer: B**

SageMaker Pipelines natively supports: Processing steps, Training steps, Tuning steps, Condition steps (if/else on metrics), and Register Model steps. Integrates with Model Registry and provides lineage tracking.

- **A** Step Functions is general-purpose, lacking ML-specific features.
- **C** MWAA works but is more operationally complex.
- **D** CodePipeline is for software CI/CD, not ML pipelines.
</details>

---

### D3-Q6 (I)

A retail company deploys a new recommendation model and wants to compare it against the current model using live traffic before full rollout.

Which strategy should be implemented?

**A.** Blue/green with instant 100% cutover.

**B.** A/B testing using SageMaker production variants with 90/10 traffic split.

**C.** Shadow deployment where new model responses aren't served to users.

**D.** Separate endpoint with CloudFront traffic splitting.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Production variants enable multiple models behind one endpoint with configurable traffic distribution. A 90/10 split measures the new model's real user engagement impact with minimal risk.

- **A** 100% cutover doesn't allow comparison.
- **C** Shadow deployment can't measure actual user engagement.
- **D** CloudFront splitting adds unnecessary complexity vs native variants.
</details>

---


### D3-Q7 (A)

An ML engineer needs to deploy a 70B parameter LLM for real-time inference. The model doesn't fit in a single GPU.

Which approach is MOST appropriate?

**A.** SageMaker endpoint with ml.p4d.24xlarge and tensor parallelism via the Large Model Inference (LMI) container.

**B.** Split the model into sub-models on separate endpoints.

**C.** SageMaker Serverless Inference with large memory.

**D.** Quantize to INT4 for a single ml.g5.xlarge GPU.

<details>
<summary>Answer</summary>

**Correct Answer: A**

The LMI container (DeepSpeed, vLLM) supports tensor parallelism across multiple GPUs. ml.p4d.24xlarge has 8 × A100 GPUs (320GB total), sufficient for 70B parameters. This is AWS-recommended for large model deployment.

- **B** Splitting an LLM into sub-models breaks the architecture.
- **C** Serverless max memory (6GB) is far below 70B model requirements (~140GB FP16).
- **D** INT4 70B ≈ 35GB; ml.g5.xlarge has only 24GB GPU memory.
</details>

---

### D3-Q8 (I)

A SageMaker Pipeline needs to auto-trigger when new training data is uploaded to a specific S3 prefix.

Which solution implements event-driven execution?

**A.** S3 event notifications → EventBridge rule → starts SageMaker Pipeline via API.

**B.** S3 lifecycle policy to start the pipeline.

**C.** CloudWatch scheduled rule checking S3 every minute.

**D.** SageMaker Pipelines natively polls S3.

<details>
<summary>Answer</summary>

**Correct Answer: A**

S3 sends PutObject events to EventBridge. A rule matches the specific prefix and targets a Lambda or direct API call to start the Pipeline. Fully event-driven, no polling.

- **B** Lifecycle policies manage storage transitions, not workflow triggers.
- **C** Polling adds cost and latency vs event-driven.
- **D** Pipelines can't poll S3 natively.
</details>

---

### D3-Q9 (F)

What is the PRIMARY difference between SageMaker real-time endpoints and SageMaker Batch Transform?

**A.** Real-time endpoints serve predictions synchronously with low latency for individual requests; Batch Transform processes large datasets asynchronously without maintaining a persistent endpoint.

**B.** Real-time endpoints are cheaper than Batch Transform.

**C.** Batch Transform provides lower latency than real-time endpoints.

**D.** Real-time endpoints can only process one request at a time.

<details>
<summary>Answer</summary>

**Correct Answer: A**

- Real-time endpoints: persistent infrastructure, synchronous responses, low-latency for individual predictions (ms), always running.
- Batch Transform: provisions compute, processes a full dataset, writes results to S3, then shuts down. No persistent infrastructure cost.

- **B** Batch Transform can be cheaper for large infrequent workloads; real-time is cheaper for consistent traffic.
- **C** Real-time is lower latency (ms vs minutes).
- **D** Endpoints handle many concurrent requests.
</details>

---

### D3-Q10 (I)

An ML engineer needs to deploy a model that processes requests taking 5-30 minutes each (e.g., generating long documents or processing large files).

Which SageMaker inference option is designed for this?

**A.** SageMaker Real-time Inference (synchronous).

**B.** SageMaker Asynchronous Inference.

**C.** SageMaker Batch Transform.

**D.** SageMaker Serverless Inference.

<details>
<summary>Answer</summary>

**Correct Answer: B**

SageMaker Asynchronous Inference is designed for requests with long processing times (up to 1 hour). It queues requests, processes them asynchronously, sends results to S3, and optionally sends SNS notifications upon completion. It also supports auto-scaling to zero when there's no traffic.

- **A** Real-time has a 60-second timeout by default (max 15 minutes) — too short for 30-minute tasks.
- **C** Batch Transform processes entire datasets, not individual requests on demand.
- **D** Serverless has a response timeout of 15 minutes max and cold start issues.
</details>

---

### D3-Q11 (F)

What is a SageMaker Inference Pipeline?

**A.** A deployment configuration that chains up to 15 containers in serial within a single endpoint, where output of one container becomes input to the next.

**B.** A training pipeline that trains multiple models.

**C.** A data ingestion pipeline from S3.

**D.** A monitoring pipeline for endpoint metrics.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Inference Pipelines chain containers serially: preprocessing → model inference → postprocessing. Data flows through each container sequentially. This enables separation of concerns, independent container updates, and a single endpoint URL for clients.

- **B** Training pipelines are SageMaker Pipelines, not Inference Pipelines.
- **C** Data ingestion uses Glue/Kinesis, not Inference Pipelines.
- **D** Monitoring uses Model Monitor.
</details>

---

### D3-Q12 (A)

An ML engineer has a SageMaker Pipeline taking 8 hours: preprocessing (2h), training (4h), evaluation (30m), registration (5m). They need to reduce execution time.

Which optimization provides the GREATEST reduction?

**A.** SageMaker Pipeline step caching to skip unchanged steps.

**B.** Warm pools for training to reduce provisioning time.

**C.** Distributed training with data parallel library for the 4-hour training step.

**D.** Run preprocessing and training in parallel.

<details>
<summary>Answer</summary>

**Correct Answer: C**

Training is the bottleneck (4h = 50% of total). Distributed data parallel across 4 instances can reduce it to ~1h, saving 3 hours — the greatest absolute reduction.

- **A** Caching helps re-runs but not the initial or changed-data execution.
- **B** Warm pools save 5-10 minutes — negligible vs 4-hour training.
- **D** Training depends on preprocessed data — can't parallelize them.
</details>

---


### D3-Q13 (I)

An ML engineer needs to deploy a model that accepts raw text, tokenizes it, runs BERT inference, and applies business rules — all as a single endpoint.

Which architecture implements this?

**A.** SageMaker Inference Pipeline with three serial containers: preprocessing (sklearn), model (PyTorch/BERT), postprocessing (custom).

**B.** Three separate endpoints chained via API Gateway.

**C.** A single container with all logic embedded.

**D.** Multi-Model Endpoint with three models.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Inference Pipeline chains containers serially within one endpoint. Each handles one concern: tokenization, inference, business rules. Provides separation of concerns and independent updates.

- **B** Multiple endpoints add latency, cost, and complexity.
- **C** Single container works but couples all logic — updating one component requires full redeployment.
- **D** MME hosts multiple similar models, not serial processing steps.
</details>

---

### D3-Q14 (F)

What is the purpose of SageMaker Model Registry?

**A.** A centralized catalog for managing model versions, tracking metadata/metrics, controlling approval status, and governing which models can be deployed to production.

**B.** A Docker container registry for ML images.

**C.** A database for storing training data.

**D.** A service for registering domain names.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Model Registry provides: model versioning (grouped in model packages), metadata tracking (accuracy, latency, training data reference), approval workflows (Pending → Approved/Rejected), and integration with deployment IAM policies to enforce governance.

- **B** Docker images go to Amazon ECR, not Model Registry.
- **C** Training data is stored in S3.
- **D** Domain names use Route 53.
</details>

---

### D3-Q15 (I)

An ML engineer is deploying a model and wants to gradually shift traffic from the old version to the new version over 30 minutes, with automatic rollback if errors exceed 5%.

Which SageMaker deployment configuration implements this?

**A.** Canary deployment with traffic shifting configuration: shift 10% initially, monitor alarms for 10 minutes, then shift remaining 90%. Configure rollback alarm on InvocationErrors.

**B.** All-at-once deployment.

**C.** Blue/green with manual switch.

**D.** Deploy to a completely separate endpoint.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker endpoint update supports deployment guardrails with canary and linear traffic shifting. You configure: initial traffic percentage, baking period (monitoring time), CloudWatch alarms for rollback triggers (error rate, latency), and automatic rollback if alarms fire.

- **B** All-at-once has no gradual rollout or automatic rollback.
- **C** Manual switching doesn't provide automatic rollback.
- **D** Separate endpoints require client-side routing changes.
</details>

---

### D3-Q16 (A)

An ML engineer needs to serve 10,000 different customer-specific models (one model per customer) from a single endpoint. Each model is ~50MB and was trained with the same XGBoost algorithm.

Which endpoint type is designed for this?

**A.** SageMaker Multi-Model Endpoint (MME) — loads models dynamically from S3 into a shared container, with LRU caching for frequently accessed models.

**B.** SageMaker Multi-Container Endpoint with 10,000 containers.

**C.** 10,000 separate SageMaker endpoints.

**D.** A single model trained on all customers' combined data.

<details>
<summary>Answer</summary>

**Correct Answer: A**

MME is specifically designed for hosting thousands of similar models (same framework/container) behind one endpoint. Models are loaded dynamically from S3 into shared memory on demand, with LRU caching evicting least-recently-used models. This provides massive cost savings vs dedicated endpoints.

- **B** Multi-Container supports max 15 containers, not 10,000.
- **C** 10,000 endpoints is extremely expensive and operationally impossible.
- **D** A single global model loses per-customer personalization.
</details>

---

### D3-Q17 (F)

What does SageMaker Serverless Inference provide that real-time endpoints do not?

**A.** Automatic scale-to-zero when there's no traffic, eliminating idle infrastructure costs for intermittent workloads.

**B.** Lower latency than real-time endpoints.

**C.** Support for larger model sizes.

**D.** GPU instance support.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Serverless Inference automatically scales to zero between requests — you only pay for compute when processing predictions. Ideal for intermittent/unpredictable traffic patterns where maintaining a persistent endpoint is wasteful.

- **B** Serverless has HIGHER latency due to cold starts (vs always-warm real-time endpoints).
- **C** Serverless has LOWER memory limits (max 6GB) than real-time.
- **D** Serverless currently supports CPU only (no GPU).
</details>

---

### D3-Q18 (I)

An ML engineer is using SageMaker Pipelines. They want a step to execute ONLY if a previous evaluation step shows accuracy > 0.9.

Which Pipeline component implements this conditional logic?

**A.** ConditionStep — evaluates a boolean condition on pipeline parameters or step outputs, directing flow to different branches.

**B.** FailStep — always fails the pipeline.

**C.** TransformStep — transforms data conditionally.

**D.** TuningStep — tunes until threshold is met.

<details>
<summary>Answer</summary>

**Correct Answer: A**

ConditionStep supports conditions like ConditionGreaterThan, ConditionEquals, etc. It evaluates properties from previous steps (e.g., evaluation accuracy from a ProcessingStep output) and branches the pipeline accordingly — e.g., register model if accuracy > 0.9, else send notification.

- **B** FailStep intentionally fails; it doesn't evaluate conditions.
- **C** TransformStep runs batch inference, not conditional logic.
- **D** TuningStep tunes hyperparameters, not conditional execution flow.
</details>

---

### D3-Q19 (I)

An ML engineer deployed a model to production. A week later, they need to roll back to the previous model version quickly.

Which SageMaker feature enables fast rollback?

**A.** Model Registry with model version tracking — redeploy the previous approved model version to the endpoint using UpdateEndpoint.

**B.** Retrain the previous model from scratch.

**C.** Restore from an S3 backup of the endpoint configuration.

**D.** Delete the endpoint and create a new one.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Model Registry stores all model versions with their artifacts, metadata, and approval status. Rolling back is simply deploying the previous version's model artifact to the endpoint via UpdateEndpoint. The deployment guardrails can also be configured for automatic rollback.

- **B** Retraining takes hours/days — not a quick rollback.
- **C** Endpoint configurations don't have S3 backups.
- **D** Deleting/recreating causes downtime and is not a rollback mechanism.
</details>

---

### D3-Q20 (A)

An ML engineer needs to deploy a model that requires both a GPU for inference and a specific custom CUDA library not available in SageMaker's pre-built containers.

How should they deploy this model?

**A.** Build a custom Docker container with the required CUDA library, register it in Amazon ECR, and specify it as the inference container when creating the SageMaker endpoint with a GPU instance type.

**B.** Install the library at inference time using a requirements.txt file.

**C.** Use SageMaker's pre-built PyTorch container and hope it includes the library.

**D.** Deploy on an EC2 instance directly without SageMaker.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Custom inference containers give full control over the runtime environment. Build a Docker image with: CUDA toolkit, the custom library, model serving code (following SageMaker's container contract: /ping and /invocations endpoints), push to ECR, and reference in endpoint configuration.

- **B** requirements.txt works for pip packages but not system-level CUDA libraries.
- **C** Pre-built containers may not include specialized CUDA libraries.
- **D** EC2 loses SageMaker's managed scaling, monitoring, and deployment features.
</details>

---


### D3-Q21 (F)

Which SageMaker endpoint auto-scaling metric is RECOMMENDED for scaling based on traffic load?

**A.** InvocationsPerInstance — scales based on the number of invocations each instance handles.

**B.** CPUUtilization — scales based on compute usage.

**C.** MemoryUtilization — scales based on memory pressure.

**D.** DiskUtilization — scales based on storage usage.

<details>
<summary>Answer</summary>

**Correct Answer: A**

InvocationsPerInstance is the recommended target-tracking metric for SageMaker endpoint auto-scaling. It directly correlates with traffic load and ensures each instance handles a manageable number of requests, maintaining consistent latency.

- **B** CPU can be misleading (some models are I/O bound, not CPU bound).
- **C** Memory is usually constant for a loaded model.
- **D** Disk is rarely the bottleneck for inference.
</details>

---

### D3-Q22 (I)

An ML engineer is building a Bedrock Agent that needs to look up customer data from DynamoDB and check inventory from an external API.

How should these capabilities be configured?

**A.** Define Action Groups with OpenAPI schemas, each backed by a Lambda function that handles the specific data source interaction.

**B.** Store all data in a Bedrock Knowledge Base.

**C.** Hard-code customer data into the system prompt.

**D.** Fine-tune the model on the DynamoDB data.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Bedrock Agents use Action Groups to define callable capabilities. Each Action Group has an OpenAPI schema (describing parameters, operations) and a Lambda function (implementing the logic). The agent's FM decides which actions to invoke based on the conversation.

- **B** Knowledge Bases are for unstructured document search, not structured DB queries.
- **C** Hard-coding is static and doesn't scale.
- **D** Fine-tuning embeds static knowledge — can't access live DynamoDB data.
</details>

---

### D3-Q23 (I)

An ML engineer wants to test a new model in production without affecting user experience. The new model should receive all production traffic for logging purposes, but only the old model's responses should be returned to users.

Which deployment pattern implements this?

**A.** Shadow variant (shadow testing) — the new model processes all requests in parallel, predictions are logged, but only the production model's response is returned to the client.

**B.** Canary deployment with 1% traffic.

**C.** A/B testing with 50/50 split.

**D.** Blue/green deployment.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker shadow testing sends a copy of production traffic to the shadow variant. Both models process every request, but only the production variant's response goes to the client. The shadow variant's predictions are logged for comparison — measuring latency, error rates, and prediction quality without user impact.

- **B** Canary sends real traffic to the new model (users see responses).
- **C** A/B testing shows new model responses to 50% of users.
- **D** Blue/green switches all traffic at once.
</details>

---

### D3-Q24 (A)

An ML engineer needs to deploy 5 different models (each using a different framework: PyTorch, TensorFlow, XGBoost, Scikit-learn, and a custom algorithm) on a single instance to share GPU resources.

Which SageMaker feature supports this?

**A.** SageMaker Inference Component — allows deploying multiple models (each with its own container and compute allocation) on shared endpoint infrastructure with per-model scaling.

**B.** Multi-Model Endpoint (MME) — supports only same-framework models.

**C.** Put all models in a single container.

**D.** Use Inference Pipeline with all 5 in series.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Inference Components (new endpoint architecture) allow deploying multiple models with different containers on shared infrastructure. Each component can specify its own container, resource allocation (CPU, memory, GPU), and auto-scaling policy independently.

- **B** MME requires all models to use the same container/framework.
- **C** A single container for 5 different frameworks is complex and fragile.
- **D** Inference Pipeline is serial processing, not independent model hosting.
</details>

---

### D3-Q25 (F)

What is the maximum number of containers in a SageMaker Inference Pipeline?

**A.** 5

**B.** 15

**C.** 50

**D.** Unlimited

<details>
<summary>Answer</summary>

**Correct Answer: B**

SageMaker Inference Pipelines support up to 15 containers chained serially. In practice, 2-5 containers are typical (preprocessing, model, postprocessing).

- **A, C, D** 15 is the documented limit.
</details>

---

### D3-Q26 (I)

An ML engineer has a model that takes 3 minutes to process a single request (video analysis). They need to handle 100 concurrent requests.

Which architecture supports this workload?

**A.** SageMaker Asynchronous Inference with auto-scaling configured to handle the queue depth, processing requests in parallel across multiple instances.

**B.** SageMaker real-time endpoint with 60-second timeout.

**C.** SageMaker Serverless Inference.

**D.** A single Lambda function.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Async Inference queues requests and processes them with configurable concurrency. With auto-scaling based on ApproximateBacklogSize (queue depth), it can scale instances to handle 100 concurrent requests. Results are written to S3 with optional SNS notifications.

- **B** Real-time has a max 15-minute timeout, but 100 concurrent 3-minute requests require significant capacity planning.
- **C** Serverless has a 15-minute timeout but limited concurrency and memory.
- **D** Lambda has a 15-minute timeout but limited resources for video processing.
</details>

---

### D3-Q27 (I)

An ML engineer wants to deploy the same model to both a cloud endpoint (SageMaker) and edge devices (IoT). The model must be optimized for each target.

Which service compiles models for multiple target platforms?

**A.** Amazon SageMaker Neo — compiles models for cloud instances (CPU/GPU), edge devices (ARM, x86), and accelerators (Inf1, Graviton) from a single trained model.

**B.** AWS IoT Greengrass only.

**C.** Amazon EC2 Auto Scaling.

**D.** AWS Lambda@Edge.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Neo compiles trained models (TensorFlow, PyTorch, XGBoost, etc.) into optimized binaries for specific target hardware. A single model can be compiled for: cloud (ml.c5, ml.p3), edge (Jetson, ARM), and custom accelerators. Neo uses TVM and other compilers for hardware-specific optimization.

- **B** Greengrass deploys to edge but doesn't compile/optimize models.
- **C** EC2 Auto Scaling is infrastructure scaling.
- **D** Lambda@Edge runs functions at CloudFront, not ML model optimization.
</details>

---

### D3-Q28 (A)

An ML engineer needs to orchestrate a complex ML workflow that includes: parallel data processing for 3 data sources, model training, human approval, deployment, and integration testing — with error handling and retry logic.

Which orchestration approach provides the MOST flexibility?

**A.** AWS Step Functions with SageMaker integration — supports parallel branches, human approval (callback tasks), error handling (Catch/Retry), and native SageMaker API actions.

**B.** SageMaker Pipelines only.

**C.** A single Lambda function with sequential calls.

**D.** Cron jobs on an EC2 instance.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Step Functions provides: Parallel states (process 3 sources simultaneously), Task states with SageMaker SDK integration, wait-for-callback for human approval, built-in Catch/Retry for error handling, and visual workflow editor. It's more flexible than SageMaker Pipelines for complex orchestration involving non-ML steps.

- **B** SageMaker Pipelines excels at ML-specific workflows but has limited support for human approval callbacks and complex branching.
- **C** A single Lambda can't handle long-running steps or parallel execution.
- **D** Cron jobs lack error handling, retry logic, and workflow visibility.
</details>

---

### D3-Q29 (F)

An ML engineer creates a SageMaker endpoint. Which CloudWatch metrics are automatically available? (Select TWO)

**A.** Invocations — total number of requests.

**B.** ModelLatency — time the model container takes to respond.

**C.** TrainingLoss — loss during the most recent training job.

**D.** DatasetSize — size of the training dataset.

**E.** Invocation4XXErrors — client error count.

<details>
<summary>Answer</summary>

**Correct Answers: A, B**

SageMaker endpoints automatically emit CloudWatch metrics: Invocations, InvocationsPerInstance, ModelLatency, OverheadLatency, Invocation4XXErrors, Invocation5XXErrors, CPUUtilization, MemoryUtilization, DiskUtilization, GPUUtilization, GPUMemoryUtilization.

- **C** TrainingLoss is a training metric, not an endpoint metric.
- **D** DatasetSize isn't a monitored metric.
- **E** is actually correct too, but among A and B being the primary operational metrics.

Note: Both A and B are automatically emitted. E is also emitted but A and B are the most commonly referenced.
</details>

---

### D3-Q30 (I)

An ML engineer is deploying a model that requires custom preprocessing logic written in Python. They want to keep the preprocessing and model inference in a single container for simplicity.

Which SageMaker feature allows custom pre/post-processing within a single container?

**A.** SageMaker Inference Toolkit with custom inference.py file — define input_fn (preprocessing), predict_fn (inference), and output_fn (postprocessing) handler functions.

**B.** Lambda layers attached to the endpoint.

**C.** API Gateway request transformations.

**D.** CloudFront edge functions.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker's serving framework allows custom handler functions in an inference.py script:
- model_fn(): load the model
- input_fn(): preprocess/deserialize input
- predict_fn(): run inference
- output_fn(): postprocess/serialize output

This keeps everything in one container without needing a full Inference Pipeline.

- **B** Lambda can't be attached directly to SageMaker endpoints.
- **C** API Gateway transforms are for API-level formatting, not ML preprocessing.
- **D** CloudFront is for content delivery, not inference logic.
</details>

---


### D3-Q31 (I)

An ML engineer is using SageMaker Pipelines with step caching enabled. Under what circumstances will a cached step be reused vs re-executed?

**A.** A step is reused from cache if its inputs (data, code, parameters) haven't changed since the last successful execution. If any input changes, the step re-executes.

**B.** Steps are always cached regardless of input changes.

**C.** Steps are never cached — they always re-execute.

**D.** Only the last pipeline run is cached.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Pipeline step caching compares a hash of all step inputs (input data S3 paths, processing scripts, hyperparameters, container image) against previous executions. If the hash matches a previous successful run, the cached output is reused — saving time and cost. Any input change invalidates the cache.

- **B** Caching is invalidated when inputs change.
- **C** Caching is opt-in but does work when enabled.
- **D** Multiple historical runs can be cached.
</details>

---

### D3-Q32 (A)

An ML engineer needs to deploy a model that handles both individual real-time requests AND nightly batch scoring of 10 million records — ideally without maintaining two separate deployments.

Which architecture minimizes operational overhead?

**A.** Deploy a SageMaker real-time endpoint for individual requests AND use SageMaker Batch Transform (pointing to the same model artifact in S3) for nightly batch scoring. Both share the same model artifact but use different compute.

**B.** Use only a real-time endpoint for both — send 10M requests one at a time.

**C.** Use only Batch Transform for both — run transforms every time a single prediction is needed.

**D.** Deploy on EC2 with custom code handling both modes.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Using the same model artifact for both: the real-time endpoint serves individual requests with low latency, and Batch Transform efficiently processes 10M records nightly with auto-provisioned/deprovision infrastructure. No code duplication — same model, different serving patterns.

- **B** 10M sequential requests to a real-time endpoint is slow and expensive.
- **C** Batch Transform has setup time — inappropriate for single real-time predictions.
- **D** Custom EC2 adds operational overhead for scaling, monitoring, and availability.
</details>

---

### D3-Q33 (I)

An ML engineer deploys a new model version and notices increased error rates. They need to automatically revert to the previous version.

Which SageMaker feature provides automatic rollback?

**A.** Deployment guardrails with CloudWatch alarms — configure an alarm on Invocation5XXErrors or ModelLatency, and SageMaker automatically rolls back the deployment if the alarm fires during the baking period.

**B.** Manual intervention from the on-call engineer.

**C.** Lambda function polling error rates every minute.

**D.** CloudWatch Events rule with a custom action.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker deployment guardrails (canary/linear traffic shifting) support auto-rollback alarms. During the baking period, if configured CloudWatch alarms breach their threshold (e.g., error rate > 5%), SageMaker automatically reverts to the previous model version. No manual intervention needed.

- **B** Manual intervention is slow and requires human availability.
- **C** Custom Lambda polling adds complexity and latency.
- **D** CloudWatch Events can trigger actions but doesn't have native SageMaker rollback integration.
</details>

---

### D3-Q34 (F)

An ML engineer wants to use SageMaker's pre-built deep learning containers for training. What do these containers provide?

**A.** Pre-configured environments with popular ML frameworks (TensorFlow, PyTorch, MXNet, Hugging Face), GPU drivers, CUDA toolkit, and common libraries — ready to use with custom training scripts (Script Mode).

**B.** Only CPU support — GPUs require custom containers.

**C.** Pre-trained models that don't need training.

**D.** Only support for SageMaker's built-in algorithms.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Deep Learning Containers (DLCs) are pre-built, tested Docker images maintained by AWS. They include: ML frameworks at specific versions, CUDA/cuDNN for GPU support, SageMaker Training Toolkit, and common libraries (numpy, pandas, etc.). Engineers provide training scripts; the container handles the environment.

- **B** DLCs support both CPU and GPU instance types.
- **C** They're training environments, not pre-trained models.
- **D** DLCs are separate from built-in algorithms — they run custom code.
</details>

---

### D3-Q35 (I)

An ML engineer needs to implement model versioning where each version includes: model artifacts, training metrics, validation results, and the training job configuration.

Which SageMaker component stores all this information together?

**A.** SageMaker Model Registry Model Package — stores model artifact S3 location, associated metrics, validation results, inference specification, and source training job reference as a versioned unit.

**B.** S3 bucket with folders per version.

**C.** DynamoDB table with model metadata.

**D.** Git tags on the training code.

<details>
<summary>Answer</summary>

**Correct Answer: A**

A Model Package in the Model Registry contains: model artifacts location (S3), inference specification (container image, input/output formats), validation specification (test data + metrics), model metrics (accuracy, latency), and training job reference. Model Package Groups version these packages.

- **B** S3 folders store artifacts but don't associate metadata, metrics, or validation.
- **C** DynamoDB requires custom schema and doesn't integrate with SageMaker natively.
- **D** Git tags version code but not model artifacts or metrics.
</details>

---

### D3-Q36 (A)

An ML engineer needs to serve a model that generates responses as a stream (token by token), similar to how ChatGPT displays text progressively.

Which SageMaker feature supports streaming inference?

**A.** SageMaker real-time endpoints with response streaming — uses InvokeEndpointWithResponseStream API to return tokens as they're generated, reducing time-to-first-token.

**B.** SageMaker Batch Transform with small batches.

**C.** SageMaker Asynchronous Inference with polling.

**D.** Standard InvokeEndpoint with large timeout.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker supports response streaming for real-time endpoints via InvokeEndpointWithResponseStream. The model container sends response chunks as they're generated (using HTTP chunked transfer encoding). This is essential for LLMs where generating the full response may take seconds but individual tokens are available sooner.

- **B** Batch Transform returns complete results, not streaming.
- **C** Async returns results to S3 after complete processing — no streaming.
- **D** Standard InvokeEndpoint waits for the entire response before returning.
</details>

---

### D3-Q37 (I)

An ML engineer is deploying a model that needs to access a private database during inference (for feature enrichment). The database is in a VPC with no internet access.

How should the endpoint be configured?

**A.** Configure the SageMaker endpoint to run within the VPC (specify subnets and security groups) so it can access the private database directly.

**B.** Give the database a public IP address.

**C.** Use a NAT gateway to route endpoint traffic to the internet.

**D.** Replicate the database to DynamoDB (public).

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker endpoints can be deployed within a VPC by specifying VPC subnets and security groups in the endpoint configuration. This allows the inference container to access private VPC resources (databases, APIs, ElastiCache) without internet exposure.

- **B** Exposing a private DB publicly violates security requirements.
- **C** NAT gateway enables outbound internet — doesn't solve VPC-to-VPC access.
- **D** Replicating to DynamoDB adds complexity and sync challenges.
</details>

---

### D3-Q38 (F)

What is a SageMaker warm pool?

**A.** Pre-provisioned compute instances kept warm between training jobs to eliminate cold-start provisioning time (typically 5-10 minutes), speeding up iterative experimentation.

**B.** A pool of pre-trained models ready for deployment.

**C.** A caching layer for inference results.

**D.** A shared GPU memory pool across training jobs.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Warm pools keep instances provisioned after a training job completes (for a configurable duration). Subsequent training jobs matching the same configuration (instance type, count) can reuse these warm instances immediately, eliminating the 5-10 minute provisioning overhead per job.

- **B** Models aren't stored in warm pools.
- **C** Warm pools are for training compute, not inference caching.
- **D** GPU memory isn't shared across jobs — it's instance-level warm provisioning.
</details>

---

### D3-Q39 (A)

An ML engineer is building an MLOps pipeline that must handle: multiple ML projects, shared infrastructure, environment promotion (dev → staging → prod), and role-based access control.

Which architecture pattern is BEST?

**A.** Multi-account strategy: separate AWS accounts for dev/staging/prod, SageMaker Projects for standardized ML workflows per team, Service Catalog for approved templates, and cross-account Model Registry for model promotion.

**B.** Single AWS account for all environments with folder-based separation.

**C.** Separate SageMaker domains per environment in the same account.

**D.** Manual deployment scripts run by individual engineers.

<details>
<summary>Answer</summary>

**Correct Answer: A**

AWS MLOps best practices recommend:
- **Multi-account**: Security boundary between environments (dev can't accidentally deploy to prod).
- **SageMaker Projects**: Standardized CI/CD templates per team with CodeCommit/CodePipeline integration.
- **Service Catalog**: Governance over which resources/templates teams can provision.
- **Cross-account Model Registry**: Models registered in dev, promoted to staging/prod accounts via approval workflows.

- **B** Single account lacks security boundaries between environments.
- **C** Separate domains don't provide account-level isolation.
- **D** Manual scripts are error-prone and unauditable.
</details>

---

### D3-Q40 (I)

An ML engineer is using SageMaker Batch Transform for nightly scoring. They want to maximize throughput for 50 million records.

Which configurations optimize Batch Transform throughput? (Select TWO)

**A.** Increase MaxConcurrentTransforms to process multiple batches in parallel per instance.

**B.** Use a single ml.t3.micro instance.

**C.** Set MaxPayloadInMB appropriately and use multiple instances (instance_count > 1) to parallelize across the dataset.

**D.** Set batch size to 1 record per request.

**E.** Disable model caching.

<details>
<summary>Answer</summary>

**Correct Answers: A, C**

- **A** MaxConcurrentTransforms enables parallel processing within each instance (uses multiple workers/threads).
- **C** Multiple instances distribute the workload (Batch Transform automatically splits input data across instances).

- **B** t3.micro is severely underpowered for large-scale inference.
- **D** Single-record batches add per-request overhead — larger batches are more efficient.
- **E** Model caching doesn't exist for Batch Transform.
</details>

---

### D3-Q41 (I)

An ML engineer needs to serve a model that takes variable-length sequences as input (e.g., sentences of different word counts). Requests vary significantly in processing time.

How should they configure the endpoint to handle this variability?

**A.** Use SageMaker endpoint with request batching (dynamic batching in the container using frameworks like Triton Inference Server), which groups variable-length requests and pads to the longest sequence, optimizing GPU utilization.

**B.** Pad all inputs to the maximum possible length before sending.

**C.** Reject requests longer than a fixed threshold.

**D.** Use only CPU instances to avoid GPU memory constraints.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Dynamic batching (via NVIDIA Triton or custom logic) groups incoming requests, pads to the longest sequence in the batch (not maximum possible length), and processes them together. This balances latency and throughput while efficiently utilizing GPU compute. The batch window and size are configurable.

- **B** Max-length padding wastes compute on unnecessary padding tokens.
- **C** Rejecting long requests harms user experience.
- **D** GPUs provide massive speedups for sequence processing — avoiding them is suboptimal.
</details>

---

### D3-Q42 (F)

What is Amazon SageMaker Inference Recommender?

**A.** A service that benchmarks your model on various instance types and configurations, recommending the optimal instance type, container configuration, and model optimizations based on your latency and cost requirements.

**B.** A service that recommends which ML algorithm to use.

**C.** A service that recommends training hyperparameters.

**D.** A service that recommends datasets for training.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Inference Recommender runs benchmarks of your model across different instance types (CPU, GPU, various sizes), container configurations, and model server settings. It produces recommendations ranked by cost-effectiveness or latency, helping engineers choose the right deployment configuration without manual benchmarking.

- **B** Algorithm recommendation is done by Autopilot.
- **C** Hyperparameter recommendation is done by HPO/AMT.
- **D** Dataset recommendation doesn't exist as an AWS service.
</details>

---

### D3-Q43 (A)

An ML engineer needs to deploy a model behind an endpoint that serves both internal microservices (via VPC) and external customers (via public internet). Different authentication is required for each.

Which architecture implements this?

**A.** Deploy the SageMaker endpoint in a VPC. For internal services: invoke via VPC endpoint (PrivateLink) with IAM authentication. For external customers: place API Gateway in front with API keys/OAuth, which invokes the endpoint via the SageMaker runtime API.

**B.** Deploy two separate endpoints — one public, one private.

**C.** Make the endpoint publicly accessible without authentication.

**D.** Use only API Gateway for all traffic.

<details>
<summary>Answer</summary>

**Correct Answer: A**

This dual-access pattern:
- **Internal**: VPC endpoint provides private, low-latency access with IAM auth (no internet traversal).
- **External**: API Gateway provides public access with configurable auth (API keys, Cognito, Lambda authorizer), rate limiting, and usage plans. Gateway invokes the endpoint via the SageMaker API.

- **B** Two endpoints double the cost for the same model.
- **C** No authentication is a security risk.
- **D** API Gateway alone doesn't differentiate internal VPC traffic.
</details>

---

### D3-Q44 (I)

An ML engineer is using SageMaker Pipelines and needs to run a pipeline step that executes a custom Docker container for specialized processing not covered by built-in step types.

Which Pipeline step type supports this?

**A.** ProcessingStep — runs a custom container for any data processing/computation, with configurable instance type, input/output locations, and environment variables.

**B.** LambdaStep — only for Lambda invocations.

**C.** TrainingStep — only for model training.

**D.** There is no way to run custom containers in Pipelines.

<details>
<summary>Answer</summary>

**Correct Answer: A**

ProcessingStep in SageMaker Pipelines supports any custom Docker container (from ECR). You specify: container image, processing script, instance type, inputs (S3), outputs (S3). This is the general-purpose "run any code" step in Pipelines — data processing, evaluation, format conversion, custom validation, etc.

- **B** LambdaStep invokes Lambda functions (15-min limit, limited resources).
- **C** TrainingStep is specifically for SageMaker Training jobs.
- **D** ProcessingStep provides full container flexibility.
</details>

---



# DOMAIN 4: ML SOLUTION MONITORING, MAINTENANCE, AND SECURITY (24%)

## Topics Covered:
- SageMaker Model Monitor (Data Quality, Model Quality, Bias Drift, Feature Attribution)
- SageMaker Clarify (bias detection, explainability)
- Data drift, concept drift, and model degradation
- Automated retraining strategies
- Security (VPC, KMS, IAM, encryption at rest/in transit)
- Model governance and compliance
- Cost optimization for ML workloads
- CloudTrail, CloudWatch, and audit logging
- ML lineage tracking
- Responsible AI and fairness

---

### D4-Q1 (I)

A fraud detection model's precision dropped from 92% to 78% after 3 months. Investigation shows input data distribution shifted significantly from training data.

Which SageMaker feature should have been configured to detect this proactively?

**A.** SageMaker Model Monitor with Data Quality monitoring.

**B.** SageMaker Debugger.

**C.** SageMaker Experiments.

**D.** CloudWatch invocation count metrics.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Model Monitor Data Quality continuously compares inference data statistics against a baseline (training distribution). It detects feature drift (mean shift, distribution changes, new categories) and generates CloudWatch alerts when violations exceed thresholds.

- **B** Debugger monitors training jobs, not production inference.
- **C** Experiments tracks metadata/lineage, not runtime drift.
- **D** Invocation count shows traffic volume, not distribution changes.
</details>

---

### D4-Q2 (I)

A healthcare company needs to ensure their ML model doesn't exhibit bias against demographics AND must provide explanations for individual predictions.

Which service addresses BOTH?

**A.** SageMaker Clarify — bias detection and SHAP-based feature attributions.

**B.** SageMaker Debugger and CloudWatch.

**C.** AWS Audit Manager and Amazon Comprehend.

**D.** SageMaker Model Monitor and Experiments.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Clarify provides:
1. **Bias detection**: Pre-training (Class Imbalance, DPL) and post-training (DPPL, DI, DCA) bias metrics.
2. **Explainability**: SHAP values for local (per-prediction) and global feature attributions.

Can run during training, at deployment (baseline), and as monitoring schedule.

- **B** Debugger monitors gradients/weights, not bias or explanations.
- **C** Audit Manager tracks compliance frameworks, not ML bias.
- **D** Model Monitor detects drift but doesn't measure fairness or provide explanations.
</details>

---

### D4-Q3 (A)

An ML engineer needs to secure a SageMaker training job processing sensitive financial data. Requirements: encryption at rest and in transit, all traffic within VPC.

Which configuration satisfies ALL requirements?

**A.** Enable inter-container traffic encryption, run in VPC with no internet, use S3 VPC endpoint, specify KMS key for output encryption.

**B.** S3 server-side encryption only, default SageMaker VPC.

**C.** Enable network isolation and use IAM roles for S3 access.

**D.** Deploy to public subnet with NAT gateway.

<details>
<summary>Answer</summary>

**Correct Answer: A**

- Inter-container encryption: encrypts data in transit between distributed training instances.
- VPC with no internet: keeps all traffic within network boundary.
- S3 VPC endpoint: S3 access without public internet.
- KMS for output: encrypts artifacts at rest.

- **B** Doesn't cover in-transit encryption or VPC isolation.
- **C** Network isolation blocks ALL network (including S3) — can't read training data.
- **D** NAT gateway routes through internet, violating VPC-only requirement.
</details>

---

### D4-Q4 (I)

An ML engineer needs model governance: track all versions, audit who approved each model, prevent unapproved models from deploying.

Which combination implements these controls?

**A.** SageMaker Model Registry (approval workflows), IAM policies restricting deployment to "Approved" models, CloudTrail for audit logging.

**B.** S3 versioning, Lambda notifications, CloudWatch Logs.

**C.** SageMaker Experiments, SNS notifications, AWS Config.

**D.** CodeCommit, CodePipeline approval gates, Organizations.

<details>
<summary>Answer</summary>

**Correct Answer: A**

- Model Registry: Centralized versioning with approval status (Pending → Approved/Rejected).
- IAM policies: Restrict CreateEndpoint/UpdateEndpoint to models with "Approved" status.
- CloudTrail: Logs all API calls including who changed approval status, when, from where.

- **B** S3 versioning lacks ML-specific metadata, approval workflows, or deployment controls.
- **C** Experiments tracks runs but doesn't provide approval workflows.
- **D** CodeCommit/CodePipeline is for software, not ML model governance.
</details>

---

### D4-Q5 (I)

A production model's accuracy degraded. Model Monitor shows NO data quality violations. The engineer suspects concept drift.

What should they do?

**A.** Configure Model Monitor Model Quality monitoring to compare predictions against ground truth, and set up automated retraining when metrics drop below threshold.

**B.** Increase data quality check frequency.

**C.** Redeploy same model with more instances.

**D.** Retrain on original training data with more epochs.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Concept drift = relationship between inputs and target changed, even though input distributions look the same. Data Quality won't catch this. Model Quality monitoring compares predictions to ground truth labels (collected after the fact), detecting accuracy degradation.

- **B** More frequent data checks won't detect concept drift.
- **C** More instances fix throughput, not accuracy.
- **D** Retraining on original data reproduces the same outdated model.
</details>

---


### D4-Q6 (I)

An ML engineer manages costs across dev, staging, and production endpoints. Production must be always available; dev endpoints are used 8 AM - 6 PM only.

Which cost optimization strategy should be implemented?

**A.** SageMaker Savings Plans for production; SageMaker Serverless Inference (scales to zero) for development.

**B.** Spot instances for all endpoints.

**C.** All environments on a single multi-model endpoint.

**D.** Inference Recommender to right-size, keep all running 24/7.

<details>
<summary>Answer</summary>

**Correct Answer: A**

- Production: Savings Plans provide up to 64% discount for committed consistent usage.
- Development: Serverless scales to zero off-hours — no charges during 14 idle hours daily.

- **B** Spot instances are NOT available for SageMaker real-time inference endpoints.
- **C** Mixing prod and dev on one endpoint creates risk.
- **D** Running dev 24/7 wastes money for 14 unused hours.
</details>

---

### D4-Q7 (I)

A company's ML model processes PII. Compliance requires data scientists can develop without accessing real PII, while production uses real data.

Which approach ensures compliance?

**A.** AWS Lake Formation column-level security to restrict PII columns, plus anonymized/synthetic data for development.

**B.** Encrypt PII with KMS and give all data scientists the key.

**C.** Single S3 bucket with object-level IAM per user.

**D.** Amazon Macie to redact PII from ALL datasets including production.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Lake Formation provides column-level security that masks/denies PII columns for dev roles. Synthetic data provides realistic distributions without real PII. Production IAM roles retain full access.

- **B** Shared decryption keys defeat access restriction purpose.
- **C** Object-level is too coarse — PII is at column level.
- **D** Redacting production PII breaks the production model.
</details>

---

### D4-Q8 (I)

A SageMaker endpoint's latency increased from 50ms to 500ms. CPU utilization is 90%+.

Which actions should be taken? (Select TWO)

**A.** Use CloudWatch metrics (CPUUtilization, ModelLatency, OverheadLatency) to diagnose the bottleneck.

**B.** Scale out with Auto Scaling (target tracking on InvocationsPerInstance).

**C.** Increase the timeout setting.

**D.** Delete and recreate the endpoint.

**E.** Switch to GPU regardless of model type.

<details>
<summary>Answer</summary>

**Correct Answers: A, B**

- **A** CloudWatch metrics identify root cause: ModelLatency confirms compute saturation.
- **B** Adding instances distributes load, reducing per-instance CPU and restoring latency.

- **C** Increasing timeout masks the problem.
- **D** Same config produces same issue.
- **E** GPUs aren't always appropriate (XGBoost, linear models) and cost more.
</details>

---

### D4-Q9 (A)

A financial company needs end-to-end ML audit trail: who trained each model, what data was used, hyperparameters selected, when deployed/retired.

Which combination provides complete lineage?

**A.** SageMaker ML Lineage Tracking (Experiments) for training artifacts, Model Registry for versions/approval history, CloudTrail for API-level deployment audit.

**B.** AWS Config, S3 access logs, CloudWatch Logs.

**C.** DynamoDB for metadata, S3 versioning, custom Lambda tracking.

**D.** Neptune graph database, Glue Data Catalog.

<details>
<summary>Answer</summary>

**Correct Answer: A**

- ML Lineage Tracking: Captures relationships (datasets → algorithms → hyperparameters → models) as a directed graph.
- Model Registry: Versions, metrics, approval status changes.
- CloudTrail: Records CreateEndpoint/UpdateEndpoint with timestamp, IAM identity, source IP.

- **B** Infrastructure-level logging misses ML-specific lineage relationships.
- **C** Custom solutions require significant development, lack ML integration.
- **D** General-purpose tools don't natively integrate with SageMaker.
</details>

---

### D4-Q10 (I)

A credit scoring model must not use race, gender, or age. But zip code (permitted feature) is highly correlated with race.

Which approach addresses this proxy discrimination?

**A.** Remove zip code entirely.

**B.** Use SageMaker Clarify to measure pre/post-training bias metrics, then apply threshold adjustment per group for equalized outcomes.

**C.** Add race as explicit feature so model "learns fairness."

**D.** Increase dataset size to dilute bias.

<details>
<summary>Answer</summary>

**Correct Answer: B**

Clarify provides systematic proxy bias detection and mitigation:
1. Pre-training metrics measure whether zip code acts as proxy.
2. Post-training metrics measure disparate impact.
3. Threshold adjustment equalizes outcomes without removing predictive features.

- **A** Removing zip code loses legitimate signal; other proxies may remain.
- **C** Adding protected attributes may violate regulations.
- **D** More data may strengthen proxy correlations.
</details>

---

### D4-Q11 (F)

What are the FOUR types of monitoring available in SageMaker Model Monitor?

**A.** Data Quality, Model Quality, Bias Drift, and Feature Attribution Drift.

**B.** CPU, Memory, Disk, and Network monitoring.

**C.** Training, Validation, Testing, and Production monitoring.

**D.** Input, Output, Latency, and Error monitoring.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Model Monitor supports four complementary types:
1. **Data Quality**: Statistical drift in input features (schema, distributions, missing values).
2. **Model Quality**: Prediction accuracy degradation vs ground truth.
3. **Bias Drift**: Fairness metrics changing over time.
4. **Feature Attribution Drift**: SHAP values/feature importance changing.

- **B** These are infrastructure metrics from CloudWatch.
- **C** These are dataset splits, not monitoring types.
- **D** These are subset of CloudWatch endpoint metrics.
</details>

---

### D4-Q12 (I)

An ML engineer needs to implement a comprehensive monitoring strategy for a model serving 10M predictions/day that alerts BEFORE customers are impacted.

Which configuration provides the MOST coverage?

**A.** Configure all four Model Monitor types (Data Quality, Model Quality, Bias Drift, Feature Attribution), each with CloudWatch alarms and SNS notifications.

**B.** Monitor only endpoint metrics (Invocations, Errors, Latency).

**C.** Weekly manual prediction review.

**D.** Single data quality monitor for missing values only.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Four monitors provide comprehensive coverage:
- Data Quality catches input distribution changes early.
- Model Quality detects accuracy degradation.
- Bias Drift flags emerging fairness issues.
- Feature Attribution Drift signals model behavior changes.

Combined with alarms/SNS, this provides proactive automated alerting.

- **B** Infrastructure metrics miss data/model quality issues.
- **C** Weekly review is too slow for 10M predictions/day.
- **D** Single check is insufficient for comprehensive monitoring.
</details>

---

### D4-Q13 (F)

What is the purpose of a Model Monitor baseline?

**A.** A statistical profile of the training data (distributions, constraints, expected ranges) that serves as the reference point for detecting drift in production data.

**B.** A minimum accuracy the model must achieve.

**C.** The first version of the model ever deployed.

**D.** The default configuration for an endpoint.

<details>
<summary>Answer</summary>

**Correct Answer: A**

The baseline is created by running a baselining job on the training dataset. It generates: statistics (mean, std, min, max, quantiles per feature), constraints (expected types, completeness, value ranges), and distribution profiles. Production data is compared against this baseline to detect violations.

- **B** Accuracy thresholds are part of Model Quality monitoring configuration, not the baseline.
- **C** Model version is tracked in Model Registry.
- **D** Endpoint configuration is separate from monitoring baselines.
</details>

---

### D4-Q14 (A)

An ML engineer discovers that their model's SHAP feature importance has shifted significantly in production — features that were previously important are now less influential, and new features dominate predictions. However, data quality and model quality metrics remain acceptable.

What does this indicate and what action should be taken?

**A.** Feature Attribution Drift indicates the model is making predictions for different reasons than during training. Even though accuracy is acceptable now, this is an early warning of potential model degradation. The engineer should investigate the root cause and consider retraining.

**B.** No action needed — if accuracy is fine, feature importance doesn't matter.

**C.** Immediately retrain without investigation.

**D.** Remove the features that became less important.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Feature Attribution Drift is a leading indicator — the model may maintain accuracy temporarily while its reasoning changes. This could mean: the data generating process has shifted, the model is relying on spurious correlations, or interpretability has degraded (explanations given to stakeholders are no longer valid). Investigation before action is key.

- **B** Feature importance matters for interpretability, trust, and regulatory compliance.
- **C** Retraining without understanding the root cause may not fix the issue.
- **D** Removing features without understanding the drift is premature.
</details>

---


### D4-Q15 (I)

An ML engineer needs to encrypt model artifacts at rest in S3 AND during transit to SageMaker training instances.

Which configuration provides both?

**A.** Use S3 server-side encryption with a customer-managed KMS key (SSE-KMS) for at-rest encryption, and SageMaker automatically uses HTTPS for data in transit between S3 and training instances.

**B.** Only enable SSL on the S3 bucket.

**C.** Use S3 bucket policies to restrict access (this doesn't encrypt data).

**D.** Store data in EBS volumes only.

<details>
<summary>Answer</summary>

**Correct Answer: A**

- At rest: SSE-KMS encrypts objects in S3 with a customer-managed key (enables key rotation, auditing via CloudTrail, fine-grained access control via key policy).
- In transit: SageMaker uses HTTPS/TLS by default when pulling data from S3, encrypting data during transfer.

- **B** SSL alone doesn't encrypt data at rest in S3.
- **C** Bucket policies control access but don't encrypt content.
- **D** EBS alone doesn't address S3 storage or transit encryption.
</details>

---

### D4-Q16 (F)

Which AWS service records all API calls made to SageMaker, providing an audit trail of who did what and when?

**A.** Amazon CloudWatch

**B.** AWS CloudTrail

**C.** AWS Config

**D.** Amazon GuardDuty

<details>
<summary>Answer</summary>

**Correct Answer: B**

CloudTrail records every API call to AWS services (including SageMaker) with: timestamp, IAM identity, source IP, request parameters, and response. This provides a complete audit trail for compliance.

- **A** CloudWatch collects metrics and logs but doesn't record API call history.
- **C** Config tracks resource configuration changes over time.
- **D** GuardDuty detects security threats, not API auditing.
</details>

---

### D4-Q17 (I)

An ML engineer is implementing automated retraining. They need to trigger retraining ONLY when model performance drops below a threshold (not on a fixed schedule).

Which architecture implements performance-based retraining?

**A.** Model Monitor Model Quality monitoring detects accuracy drop → CloudWatch alarm triggers → EventBridge rule starts SageMaker Pipeline for retraining with recent data.

**B.** Fixed weekly cron job for retraining regardless of performance.

**C.** Retrain whenever new data arrives (regardless of performance).

**D.** Manual retraining when users complain.

<details>
<summary>Answer</summary>

**Correct Answer: A**

This event-driven approach retrains only when needed:
1. Model Quality compares predictions to ground truth continuously.
2. When metrics breach threshold → CloudWatch alarm fires.
3. EventBridge routes the alarm to a SageMaker Pipeline.
4. Pipeline retrains with recent data, evaluates, and conditionally deploys.

- **B** Fixed schedules waste resources when the model is performing well.
- **C** New data doesn't necessarily mean the model has degraded.
- **D** Reactive approach means customers already experienced poor predictions.
</details>

---

### D4-Q18 (A)

An ML engineer needs to implement least-privilege access for their ML team. Roles include: data scientists (experiment/train), ML engineers (deploy/monitor), and data engineers (data pipelines).

Which IAM strategy is MOST appropriate?

**A.** Create separate IAM roles per function: Data Scientist role (SageMaker Studio, Training, Experiments, read-only S3); ML Engineer role (Model Registry, Endpoints, Pipelines, Model Monitor); Data Engineer role (Glue, S3 write, Feature Store ingest). Use SageMaker execution roles with scoped permissions.

**B.** Give all team members AdministratorAccess for simplicity.

**C.** Single shared IAM user with all permissions.

**D.** Use root account credentials for all operations.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Least-privilege principle: each role gets ONLY the permissions needed for their function. SageMaker execution roles (attached to notebooks, training jobs, endpoints) should also be scoped — a training role doesn't need deployment permissions.

- **B** Admin access violates least privilege and increases blast radius of compromised credentials.
- **C** Shared users prevent audit trail attribution.
- **D** Root credentials should never be used for operational work.
</details>

---

### D4-Q19 (F)

What is the difference between data drift and concept drift?

**A.** Data drift: input feature distributions change. Concept drift: the relationship between inputs and target variable changes (even if input distributions stay the same).

**B.** They are the same thing.

**C.** Data drift affects training; concept drift affects inference only.

**D.** Data drift is about volume; concept drift is about velocity.

<details>
<summary>Answer</summary>

**Correct Answer: A**

- **Data drift** (covariate shift): P(X) changes. Example: average customer age shifts from 35 to 55. Detectable by comparing input statistics to baseline.
- **Concept drift**: P(Y|X) changes. Example: same age group now has different buying patterns. Only detectable by comparing predictions to actual outcomes.

- **B** They require different detection methods.
- **C** Both can affect production inference performance.
- **D** These aren't volume/velocity concepts.
</details>

---

### D4-Q20 (I)

An ML engineer needs to ensure SageMaker notebook instances cannot access the internet (to prevent data exfiltration).

Which configuration enforces this?

**A.** Launch the notebook instance in a VPC private subnet with no NAT gateway or internet gateway, and use VPC endpoints for AWS service access (S3, SageMaker API, ECR).

**B.** Set a strong password on the notebook.

**C.** Disable root access on the notebook instance.

**D.** Use a smaller instance type.

<details>
<summary>Answer</summary>

**Correct Answer: A**

A private subnet without NAT/IGW prevents all internet access. VPC endpoints (S3 gateway endpoint, SageMaker interface endpoint, ECR endpoint) provide private connectivity to required AWS services without internet traversal.

- **B** Passwords control user access, not network access.
- **C** Root access control is a best practice but doesn't affect network isolation.
- **D** Instance size has no relationship to network security.
</details>

---

### D4-Q21 (I)

An ML engineer discovers that a deployed model occasionally produces predictions with extremely low confidence (< 5%). These low-confidence predictions are often wrong.

What monitoring/handling strategy should be implemented?

**A.** Implement a confidence threshold filter: predictions below the threshold are flagged for human review (human-in-the-loop), logged separately for analysis, and optionally replaced with a default/conservative response.

**B.** Return all predictions regardless of confidence.

**C.** Increase the model's temperature to produce more confident outputs.

**D.** Remove the confidence score from the response entirely.

<details>
<summary>Answer</summary>

**Correct Answer: A**

A confidence-based routing strategy:
1. Below threshold → route to human review or return conservative default.
2. Log low-confidence cases → identify patterns (new data types, edge cases).
3. Use accumulated low-confidence examples → targeted data collection for retraining.

This protects user experience while gathering data for improvement.

- **B** Serving unreliable predictions harms users and trust.
- **C** Artificially inflating confidence doesn't improve prediction quality.
- **D** Confidence scores provide valuable operational information.
</details>

---

### D4-Q22 (A)

A company operating in a regulated industry (HIPAA) needs to deploy ML models with the following security requirements: encrypted data at rest, encrypted data in transit, VPC isolation, audit logging, and access control to model artifacts.

Which COMPLETE security architecture satisfies HIPAA requirements?

**A.** KMS encryption for S3/EBS (at rest) + TLS/inter-container encryption (in transit) + VPC with private subnets and VPC endpoints (isolation) + CloudTrail (audit) + IAM roles with least-privilege and S3 bucket policies (access control) + BAA (Business Associate Agreement) with AWS.

**B.** Enable S3 encryption only.

**C.** Use VPC and IAM only.

**D.** Enable CloudTrail logging only.

<details>
<summary>Answer</summary>

**Correct Answer: A**

HIPAA compliance requires defense in depth:
- Encryption at rest (KMS for S3, EBS, and model artifacts)
- Encryption in transit (TLS, inter-container encryption)
- Network isolation (VPC, security groups, NACLs)
- Audit trail (CloudTrail for API calls, S3 access logs)
- Access control (IAM, resource policies)
- BAA with AWS (required legal agreement for HIPAA)

All components are necessary — no single measure is sufficient.

- **B, C, D** Each addresses only one aspect; HIPAA requires comprehensive controls.
</details>

---

### D4-Q23 (F)

Which SageMaker Clarify bias metric measures whether the model's positive prediction rate differs across demographic groups?

**A.** Disparate Impact (DI) — ratio of positive prediction rates between groups. A value of 1.0 indicates parity.

**B.** RMSE — root mean squared error.

**C.** AUC-ROC — area under the curve.

**D.** Perplexity — language model metric.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Disparate Impact (DI) = P(positive prediction | Group A) / P(positive prediction | Group B). A DI of 1.0 means both groups receive positive predictions at the same rate. Values significantly below 0.8 or above 1.25 may indicate unfair bias. The "4/5ths rule" in US employment law uses DI ≥ 0.8 as a threshold.

- **B** RMSE measures prediction error magnitude (regression).
- **C** AUC measures discriminative ability, not fairness.
- **D** Perplexity measures language model quality.
</details>

---

### D4-Q24 (I)

An ML engineer configured Model Monitor Data Quality monitoring. The monitor detected that a feature's mean has shifted by 15% compared to the baseline.

What should the engineer's FIRST response be?

**A.** Investigate whether the shift is a genuine change in the data (seasonal pattern, business change) or a data quality issue (upstream pipeline bug, data source change), before taking action.

**B.** Immediately retrain the model without investigation.

**C.** Ignore the alert — 15% is probably noise.

**D.** Increase the alarm threshold to avoid future alerts.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Not all drift is harmful. A 15% mean shift could be: seasonal (holiday shopping patterns), legitimate business change (new product category), or a bug (data pipeline issue). Investigation determines the correct response: if legitimate and model still performs well — update the baseline; if a bug — fix the pipeline; if harmful drift — retrain.

- **B** Retraining without understanding the cause may retrain on bad data.
- **C** Ignoring may miss genuine model degradation.
- **D** Increasing thresholds reduces monitoring effectiveness.
</details>

---


### D4-Q25 (I)

An ML engineer needs to track how much each SageMaker resource costs per ML project, as the team runs multiple projects sharing the same AWS account.

Which approach enables per-project cost allocation?

**A.** Apply AWS resource tags (e.g., "Project=ChurnModel") to all SageMaker resources (training jobs, endpoints, processing jobs), then use AWS Cost Explorer with tag-based grouping to analyze costs per project.

**B.** Create separate AWS accounts per project.

**C.** Estimate costs manually from instance hours.

**D.** Use SageMaker Savings Plans to track costs.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Resource tagging with Cost Explorer provides granular cost visibility without the overhead of multi-account management. Tags propagate to Cost and Usage Reports, enabling: per-project cost dashboards, budget alerts per project, and chargeback to business units.

- **B** Separate accounts work but add significant operational overhead for resource sharing.
- **C** Manual estimation is error-prone and time-consuming.
- **D** Savings Plans reduce costs but don't provide per-project tracking.
</details>

---

### D4-Q26 (A)

An ML engineer needs to implement a model refresh strategy for a real-time recommendation system. They need to balance model freshness (adapting to new trends) with stability (not degrading on established patterns).

Which strategy provides this balance?

**A.** Champion-Challenger framework: keep the current model (champion) serving traffic, continuously train new models (challengers) on recent data, deploy challengers as shadow variants to compare performance, promote to champion only if it outperforms on both recent AND historical evaluation data.

**B.** Retrain and deploy a new model every hour.

**C.** Never update the model to maintain stability.

**D.** Randomly select between old and new models for each request.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Champion-Challenger:
1. Champion serves all production traffic.
2. Challengers train on recent data (weekly/daily).
3. Shadow testing evaluates challengers on live traffic without user impact.
4. Promote only when the challenger wins on BOTH metrics: better on recent trends AND doesn't degrade on historical patterns.

- **B** Hourly retraining is expensive and may overfit to short-term noise.
- **C** Never updating allows the model to become stale.
- **D** Random selection doesn't compare performance systematically.
</details>

---

### D4-Q27 (F)

What does Amazon SageMaker Clarify measure with "pre-training" bias metrics?

**A.** Bias and imbalances present in the training DATA before any model is trained — e.g., class imbalance, representation disparity across demographic groups in the dataset.

**B.** Bias in the model's predictions after training.

**C.** Bias in the deployment infrastructure.

**D.** Bias in the feature engineering code.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Pre-training bias metrics analyze the DATASET (before model training): Class Imbalance (CI), Difference in Proportions of Labels (DPL), Kolmogorov-Smirnov (KS), Conditional Demographic Disparity (CDD). They identify if certain groups are underrepresented or if label distributions differ across groups.

- **B** Post-training metrics measure prediction bias.
- **C** Infrastructure doesn't have "bias" in the ML fairness sense.
- **D** Code bias would be a logic error, not what Clarify measures.
</details>

---

### D4-Q28 (I)

An ML engineer has deployed a model and wants to receive a notification within 5 minutes if the model's error rate exceeds 10%.

Which monitoring configuration achieves this?

**A.** Create a CloudWatch alarm on the Invocation5XXErrors/Invocations ratio with a threshold of 10%, evaluation period of 5 minutes, and an SNS topic action for notifications.

**B.** Check CloudWatch dashboard manually every hour.

**C.** Use Model Monitor scheduled every 24 hours.

**D.** Enable CloudTrail and review logs weekly.

<details>
<summary>Answer</summary>

**Correct Answer: A**

CloudWatch alarms provide near-real-time alerting. Configure: metric math to compute error rate (5XX errors / total invocations), threshold of 0.10, evaluation period of 1 data point in 5 minutes, alarm action to SNS for email/Slack/PagerDuty notification.

- **B** Manual checking doesn't meet "within 5 minutes" requirement.
- **C** 24-hour schedule is too slow for 5-minute SLA.
- **D** CloudTrail is for API audit, not operational monitoring.
</details>

---

### D4-Q29 (I)

An ML engineer needs to ensure that a SageMaker endpoint's IAM execution role follows least-privilege. The model only needs to: read from a specific S3 bucket, write predictions to CloudWatch, and call DynamoDB for feature enrichment.

Which IAM policy scope is correct?

**A.** Scoped policy: Allow s3:GetObject on the specific bucket ARN, Allow cloudwatch:PutMetricData, Allow dynamodb:GetItem on the specific table ARN. Deny everything else.

**B.** AmazonSageMakerFullAccess managed policy.

**C.** AdministratorAccess.

**D.** PowerUserAccess.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Least privilege means granting ONLY the specific permissions required, scoped to specific resources (ARNs). This minimizes the blast radius if the endpoint is compromised.

- **B** SageMakerFullAccess grants broad SageMaker permissions beyond what this endpoint needs.
- **C** AdministratorAccess grants everything — maximum risk.
- **D** PowerUser is broad access minus IAM management — still too permissive.
</details>

---

### D4-Q30 (A)

An ML engineer has multiple models in production and needs to implement a monitoring strategy that detects issues at different time scales: immediate (seconds), short-term (hours), and long-term (weeks).

Which monitoring architecture covers all time scales?

**A.** Immediate: CloudWatch alarms on endpoint metrics (errors, latency) with 1-minute evaluation. Short-term: Model Monitor hourly data quality checks comparing distributions. Long-term: Weekly Model Quality checks comparing predictions to ground truth, plus monthly Bias Drift and Feature Attribution monitoring.

**B.** Only CloudWatch alarms for all time scales.

**C.** Only weekly Model Monitor for all time scales.

**D.** Daily email reports summarizing all metrics.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Multi-timescale monitoring catches different failure modes:
- **Seconds/minutes**: Infrastructure failures, sudden error spikes (CloudWatch).
- **Hours**: Data pipeline issues, sudden distribution shifts (Data Quality).
- **Weeks**: Gradual performance degradation, concept drift (Model Quality), evolving bias (Bias Drift).

Each layer has different resolution, cost, and failure mode coverage.

- **B** CloudWatch metrics don't measure data/model quality.
- **C** Weekly monitoring misses immediate failures.
- **D** Daily reports have 24-hour latency — too slow for critical issues.
</details>

---

### D4-Q31 (F)

What is the SageMaker Model Monitor schedule?

**A.** A configured frequency (hourly, daily, or custom cron) at which Model Monitor automatically collects inference data, compares it against the baseline, and generates violation reports.

**B.** The schedule for model retraining.

**C.** The endpoint's uptime schedule.

**D.** The time when the model was created.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Model Monitor schedules define how often the monitoring job runs. Each execution: collects captured inference data from the data capture configuration, runs analysis comparing against the baseline, generates constraint violation reports in S3, and optionally emits CloudWatch metrics for alarming.

- **B** Retraining schedules are configured separately (via Pipelines/EventBridge).
- **C** Endpoint uptime is managed by Auto Scaling, not Model Monitor.
- **D** Model creation time is metadata, not a monitoring schedule.
</details>

---

### D4-Q32 (I)

An ML engineer needs to capture inference requests and responses for a SageMaker endpoint to enable monitoring and debugging.

Which feature enables this?

**A.** SageMaker Data Capture — automatically logs a configurable percentage of inference requests and responses (input/output) to S3 for later analysis by Model Monitor.

**B.** CloudWatch Logs.

**C.** S3 access logs.

**D.** VPC flow logs.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Data Capture is configured on the endpoint and automatically saves inference I/O:
- Configurable sampling (1-100% of requests).
- Saves to S3 in JSON lines format.
- Captures input data, output predictions, and custom metadata.
- Model Monitor reads from this S3 location for analysis.

- **B** CloudWatch Logs capture container stdout/stderr, not structured inference data.
- **C** S3 access logs track S3 API calls, not inference requests.
- **D** VPC flow logs capture network packet metadata, not request content.
</details>

---

### D4-Q33 (A)

An ML engineer needs to implement a complete model governance framework for a regulated bank. Requirements: model risk management, documentation, periodic validation, and regulatory reporting.

Which architecture satisfies banking regulations (SR 11-7)?

**A.** SageMaker Model Cards for documentation (model purpose, risk rating, limitations, ethical considerations) + Model Registry for version control/approval + Model Monitor for ongoing validation + Clarify for bias reporting + CloudTrail for audit trail. All integrated with the bank's existing model risk management workflow.

**B.** A shared spreadsheet tracking model versions.

**C.** Only Model Registry for versioning.

**D.** Annual manual model review without automation.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SR 11-7 (Federal Reserve model risk management guidance) requires:
- Model documentation (purpose, limitations, assumptions) → Model Cards.
- Model inventory with version control → Model Registry.
- Ongoing monitoring and validation → Model Monitor.
- Fairness/bias assessment → Clarify.
- Audit trail → CloudTrail.
- Periodic review cadence → automated monitoring schedules.

- **B** Spreadsheets lack automation, aren't auditable, and don't scale.
- **C** Registry alone doesn't provide documentation, monitoring, or bias assessment.
- **D** Annual review is insufficient — regulators expect ongoing monitoring.
</details>

---

### D4-Q34 (I)

An ML engineer accidentally deployed a model that was trained on data containing a PII leak (social security numbers in a feature that should have been anonymized). The model is currently serving production traffic.

What is the correct incident response sequence?

**A.** 1) Immediately roll back to previous model version. 2) Stop data capture to prevent further PII logging. 3) Delete captured inference data containing PII from S3. 4) Investigate how PII entered training pipeline. 5) Retrain model on properly anonymized data. 6) Document incident per compliance requirements.

**B.** Leave the model running while investigating.

**C.** Delete the endpoint entirely without rollback.

**D.** Notify customers and ask them to re-submit requests.

<details>
<summary>Answer</summary>

**Correct Answer: A**

PII incidents require immediate containment followed by remediation:
1. Rollback stops PII exposure immediately.
2. Stopping capture prevents additional PII from being logged.
3. Deleting captured PII data limits the scope of exposure.
4. Root cause analysis prevents recurrence.
5. Clean retrain produces a PII-free model.
6. Documentation satisfies regulatory requirements.

- **B** Continued serving extends the exposure window.
- **C** Deleting without rollback causes service outage.
- **D** Customer notification may be needed per regulations but isn't the first action.
</details>

---

### D4-Q35 (F)

What is an Amazon SageMaker Model Card?

**A.** A documentation artifact that records model details: intended use, training data, performance metrics, limitations, ethical considerations, and risk rating — providing transparency and governance documentation.

**B.** A credit card used to pay for SageMaker services.

**C.** A physical card sent to certified ML engineers.

**D.** A type of model architecture.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Model Cards provide standardized model documentation including: model overview (purpose, version, owner), intended use cases, training details, evaluation metrics across subgroups, limitations and recommendations, ethical considerations, and risk rating. They integrate with Model Registry for versioned documentation.

- **B, C, D** None of these are correct definitions of SageMaker Model Cards.
</details>

---


### D4-Q36 (I)

An ML engineer wants to use Amazon Bedrock Guardrails to prevent their chatbot from discussing competitors, using profanity, or contradicting official product specs.

Which configuration addresses ALL requirements?

**A.** Content filters (profanity), denied topics (competitor mentions), and grounding checks against product specification documents.

**B.** Prompt engineering only.

**C.** Word filters for competitor names and profanity filter only.

**D.** Fine-tune the model to avoid these topics.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Bedrock Guardrails layers:
1. Content filters: Block harmful content including profanity.
2. Denied topics: Custom policies blocking specific subjects (competitors) with sample phrases.
3. Grounding checks: Validate responses against reference documents, blocking contradictions.

- **B** Prompt engineering is easily bypassed via jailbreaking.
- **C** Word filters miss synonyms/misspellings; no grounding check.
- **D** Fine-tuning is expensive and slow to update.
</details>

---

### D4-Q37 (I)

An ML engineer is troubleshooting a SageMaker training job that failed after 6 hours. They need to understand what happened.

Which resources provide debugging information? (Select TWO)

**A.** CloudWatch Logs — container stdout/stderr from the training job, including error messages and stack traces.

**B.** SageMaker Debugger — captures training metrics (loss, gradients, activations) over time, detecting issues like vanishing gradients or exploding losses.

**C.** AWS Trusted Advisor.

**D.** Amazon Inspector.

**E.** Route 53 health checks.

<details>
<summary>Answer</summary>

**Correct Answers: A, B**

- **A** CloudWatch Logs capture all training container output: errors, exceptions, custom print statements, framework logs. Essential for understanding failures.
- **B** Debugger captures tensor-level information during training, identifying issues like loss not decreasing, gradient anomalies, or feature correlation problems.

- **C** Trusted Advisor is for cost/security best practices.
- **D** Inspector is for EC2 vulnerability assessment.
- **E** Route 53 is for DNS health checks.
</details>

---

### D4-Q38 (A)

An ML engineer needs to handle model versioning for a model that's updated daily with fresh data. They need to maintain the ability to: reproduce any historical version, compare performance across versions, and roll back instantly.

Which architecture supports this?

**A.** SageMaker Model Registry with model package groups (one package per daily version), each storing: model artifact S3 URI, training job reference, evaluation metrics, approval status, and deployment history. Use production variants for instant rollback between versions.

**B.** Overwrite the same S3 file each day with the new model.

**C.** Keep only the current and previous version.

**D.** Store versions in Git LFS.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Model Registry as a versioned catalog:
- Every daily model becomes a version in the package group.
- Each version links to its artifact, metrics, training job (for reproducibility).
- Approval status gates deployment.
- Endpoint production variants enable instant traffic switching between versions.
- Historical versions remain accessible indefinitely for comparison.

- **B** Overwriting loses all history — can't reproduce or roll back.
- **C** Only two versions limits comparison and rollback options.
- **D** Git LFS isn't designed for ML model governance workflows.
</details>

---

### D4-Q39 (I)

An ML engineer is responsible for ensuring fair outcomes in an ML hiring system. They need to demonstrate to regulators that the system doesn't discriminate based on gender.

Which workflow demonstrates compliance?

**A.** Use Clarify pre-training analysis to document class balance by gender → train model → use Clarify post-training bias metrics (DI, DPPL) to measure fairness → generate a Model Card documenting bias assessment → implement continuous Bias Drift monitoring → provide the complete report to regulators.

**B.** Train model and assert it's fair without measurement.

**C.** Remove gender from features and declare the model unbiased.

**D.** Test on a small sample and extrapolate.

<details>
<summary>Answer</summary>

**Correct Answer: A**

This workflow provides documented evidence of fairness analysis:
1. Pre-training: Documents if training data is representative.
2. Post-training: Quantifies prediction fairness (Disparate Impact, Difference in Positive Proportions).
3. Model Card: Formal documentation for audit trail.
4. Continuous monitoring: Ensures fairness doesn't degrade over time.
5. Complete report: Evidence for regulatory review.

- **B** Assertions without evidence don't satisfy regulators.
- **C** Removing a feature doesn't eliminate proxy bias.
- **D** Small samples don't provide statistically reliable fairness measurements.
</details>

---

### D4-Q40 (F)

What is the purpose of VPC endpoints (PrivateLink) when used with SageMaker?

**A.** They allow SageMaker resources in a private VPC (no internet) to access AWS services (S3, SageMaker API, ECR) through the AWS private network without traversing the public internet.

**B.** They speed up model training.

**C.** They reduce the cost of S3 storage.

**D.** They provide DDoS protection.

<details>
<summary>Answer</summary>

**Correct Answer: A**

VPC endpoints create private connections between your VPC and AWS services:
- Gateway endpoints (S3, DynamoDB): Route traffic through the AWS network.
- Interface endpoints (SageMaker API, ECR, CloudWatch): ENIs in your subnet with private IPs.

This enables fully private ML workflows without internet access.

- **B** VPC endpoints don't affect training computation speed.
- **C** They don't change storage pricing.
- **D** DDoS protection is provided by AWS Shield.
</details>

---

### D4-Q41 (I)

An ML engineer needs to determine the optimal retraining frequency for a model. Too frequent is wasteful; too infrequent allows performance degradation.

Which approach determines the right frequency?

**A.** Monitor model quality metrics continuously. Analyze the historical rate of performance degradation to estimate how quickly the model becomes stale. Set retraining triggers based on performance thresholds rather than fixed schedules.

**B.** Always retrain daily regardless of performance.

**C.** Never retrain — deploy once and maintain forever.

**D.** Retrain only when customers complain.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Data-driven retraining frequency: observe how quickly model quality degrades after each retrain. If performance stays acceptable for 2 weeks before crossing the threshold, schedule retraining every 10 days (with buffer). Alternatively, use event-driven retraining triggered by Model Quality alarms for adaptive frequency.

- **B** Daily retraining is expensive if the model remains accurate for weeks.
- **C** All models degrade eventually due to data/concept drift.
- **D** Reactive approach means users already experienced poor quality.
</details>

---

### D4-Q42 (A)

An ML engineer is building a system where model predictions have significant financial consequences (loan approvals). Regulators require that the company can explain WHY each decision was made, even months later.

Which architecture ensures retrospective explainability?

**A.** Enable Data Capture to log all inference inputs/outputs to S3. For each prediction, run Clarify SHAP explanations and store the explanation alongside the prediction. Use S3 lifecycle policies to retain data for the regulatory retention period. Model Registry tracks which model version made each decision.

**B.** Log only the final yes/no decision without explanation.

**C.** Provide explanations only when customers request them.

**D.** Generate explanations only for denied applications.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Regulatory requirements demand:
- Full audit trail (every input, prediction, and explanation stored).
- Retroactive explainability (SHAP stored at prediction time, not computed later with potentially different model).
- Version tracking (which model version, which features, which weights made the decision).
- Retention compliance (data retained for regulatory period, e.g., 7 years).

- **B** Decision without explanation doesn't satisfy "right to explanation."
- **C** On-demand explanation may be difficult if model version is retired.
- **D** Regulators may request explanations for ANY decision.
</details>

---

### D4-Q43 (I)

An ML engineer is using SageMaker and wants to ensure all training data is versioned so experiments are reproducible.

Which approach provides reliable data versioning?

**A.** Use S3 versioning on training data buckets combined with SageMaker Experiments/Lineage tracking that records the specific S3 version ID used for each training job.

**B.** Use timestamped S3 prefixes (s3://bucket/2024-01-15/data.csv) for each training run.

**C.** Keep all data in a single unversioned file that gets overwritten.

**D.** Store data in DynamoDB for versioning.

<details>
<summary>Answer</summary>

**Correct Answer: A**

S3 versioning maintains every version of every object. SageMaker Lineage Tracking records the exact S3 URI (including version ID) used for each training job. This enables: reproducing any experiment exactly, comparing datasets across experiments, and auditing what data influenced each model.

- **B** Timestamped prefixes work but require manual management and don't track versions of modified files.
- **C** Overwriting loses all history and reproducibility.
- **D** DynamoDB isn't designed for large ML training datasets.
</details>

---

### D4-Q44 (F)

An ML engineer receives an alarm that their endpoint's Invocation5XXErrors metric has spiked. What does this indicate?

**A.** The model container or infrastructure is experiencing server-side errors — the inference code is crashing, out of memory, or the container is unhealthy.

**B.** The clients are sending invalid requests (client-side errors).

**C.** The model is making incorrect predictions.

**D.** The endpoint is receiving too many requests.

<details>
<summary>Answer</summary>

**Correct Answer: A**

5XX errors are SERVER-side errors: container crashes, out-of-memory, unhandled exceptions in inference code, health check failures, or infrastructure issues. Investigate: CloudWatch Logs for error messages, MemoryUtilization for OOM, container restart counts.

- **B** Client errors are 4XX (bad request format, auth failure).
- **C** Incorrect predictions are accuracy issues, not HTTP errors.
- **D** Too many requests without scaling is a capacity issue that may lead to 5XX, but the metric itself indicates server errors, not just high traffic.
</details>

---

### D4-Q45 (I)

An ML engineer needs to implement A/B testing between two model versions and determine statistical significance of the difference.

Which approach provides rigorous A/B testing?

**A.** Deploy both versions as production variants with traffic split, collect predictions and outcomes for both, then apply statistical hypothesis testing (chi-square, t-test, or Bayesian methods) to determine if the performance difference is statistically significant (p < 0.05).

**B.** Run each model for one day and compare aggregate metrics.

**C.** Use the model with higher accuracy on the test set without live testing.

**D.** Ask team members which model seems better.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Rigorous A/B testing requires:
1. Simultaneous exposure (production variants eliminate time-based confounders).
2. Sufficient sample size (determined by power analysis before starting).
3. Statistical testing (determines if observed differences are real vs noise).
4. Appropriate metrics (business KPIs, not just ML metrics).

- **B** One day may not provide enough samples for significance.
- **C** Offline metrics don't always translate to production performance.
- **D** Subjective opinions aren't statistical evidence.
</details>

---

### D4-Q46 (A)

An ML engineer is building a multi-tenant SageMaker platform where multiple teams share infrastructure. They need: resource isolation between teams, cost attribution, and prevent one team from affecting another's endpoints.

Which architecture provides multi-tenant isolation?

**A.** Separate SageMaker Domains per team (within same account) with: domain-level IAM roles scoped to team-specific S3 prefixes, resource tags for cost allocation, separate VPC subnets per team with security group isolation, and resource quotas (Service Quotas) per team.

**B.** Single shared domain with one IAM role for everyone.

**C.** Separate AWS accounts per team with no shared resources.

**D.** One endpoint shared by all teams.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker Domains provide logical isolation within an account:
- Separate user profiles with scoped execution roles.
- Tag-based cost allocation per team.
- VPC subnet/security group isolation prevents network cross-talk.
- Service Quotas limit blast radius (one team can't consume all instances).

- **B** Shared roles lack isolation and audit attribution.
- **C** Full account separation may be overkill and prevents beneficial sharing.
- **D** Shared endpoint creates dependency and risk.
</details>

---

### D4-Q47 (I)

An ML engineer is concerned about model theft — unauthorized access to their proprietary trained model artifacts.

Which security measures protect model intellectual property on SageMaker?

**A.** Encrypt model artifacts with customer-managed KMS key (only authorized roles can decrypt), restrict S3 bucket policy to specific IAM roles, deploy endpoints in VPC (no public access), and enable CloudTrail to audit all model artifact access.

**B.** Make the S3 bucket public for easy access by the team.

**C.** Rely on AWS's default security without additional measures.

**D.** Store model artifacts on a public GitHub repository.

<details>
<summary>Answer</summary>

**Correct Answer: A**

Defense in depth for model IP:
- KMS encryption: Only principals with key usage permission can access the model.
- S3 bucket policy: Restricts who can read/write model artifacts.
- VPC: Prevents unauthorized network access to endpoints/model.
- CloudTrail: Detects unauthorized access attempts.

- **B** Public buckets expose models to anyone.
- **C** Default security is a baseline but insufficient for IP protection.
- **D** Public repos make models freely accessible.
</details>

---

### D4-Q48 (I)

An ML engineer needs to implement a canary deployment that monitors a custom business metric (e.g., conversion rate) during the baking period, not just standard error rates.

How can custom metrics be used for deployment rollback?

**A.** Publish the custom business metric to CloudWatch from the application layer (via SDK), create a CloudWatch alarm on that metric, then reference the alarm in the SageMaker endpoint deployment configuration as a rollback trigger.

**B.** Custom metrics can't be used for SageMaker deployment rollback.

**C.** Modify the SageMaker container to emit custom metrics.

**D.** Use only built-in SageMaker metrics for rollback decisions.

<details>
<summary>Answer</summary>

**Correct Answer: A**

SageMaker deployment guardrails reference CloudWatch alarms — they don't care how the metric is generated. Any CloudWatch metric (including custom metrics published by your application) can trigger rollback:
1. Application code computes conversion rate, publishes to CloudWatch.
2. CloudWatch alarm monitors conversion rate with threshold.
3. SageMaker checks this alarm during baking period.
4. If alarm fires → automatic rollback.

- **B** Custom metrics are fully supported via CloudWatch alarms.
- **C** While possible, the container doesn't need to emit business metrics — the application layer can.
- **D** Any CloudWatch alarm can be used, not just SageMaker built-in metrics.
</details>

---



---

# ANSWER KEY — COMPLETE REFERENCE

---

## Domain 1: Data Preparation for Machine Learning (56 Questions)

| # | Answer | Difficulty | Key Topic |
|---|--------|-----------|-----------|
| D1-Q1 | A | I | Glue ETL + Crawlers for automated pipelines |
| D1-Q2 | C | I | Feature Store online + offline sync |
| D1-Q3 | B | I | SageMaker Data Wrangler for feature engineering |
| D1-Q4 | A | A | Glue DataBrew + bookmarks for data quality |
| D1-Q5 | A, C | I | SMOTE + stratified sampling for imbalanced data |
| D1-Q6 | A | I | Glue JDBC for RDS-S3 joins |
| D1-Q7 | A | A | Kinesis Data Analytics (Flink) for streaming features |
| D1-Q8 | C | F | Parquet columnar format for analytics |
| D1-Q9 | B | F | SageMaker Ground Truth for labeling |
| D1-Q10 | C | I | Model-based imputation for MNAR data |
| D1-Q11 | B | F | Train/validation/test split purpose |
| D1-Q12 | B | I | Chronological split for time-series |
| D1-Q13 | A | A | IoT streaming features at scale |
| D1-Q14 | B | F | Feature Store online store for real-time |
| D1-Q15 | B | I | Temporal feature engineering |
| D1-Q16 | B | I | EMR + spot for large one-time ETL |
| D1-Q17 | A | A | Shared containers for train/serve consistency |
| D1-Q18 | B | F | Ground Truth active learning cost reduction |
| D1-Q19 | B | I | Rare category grouping + target encoding |
| D1-Q20 | A | A | Multi-source unified pipeline |
| D1-Q21 | B | F | Athena for serverless S3 SQL |
| D1-Q22 | B | I | Log transform / winsorization for outliers |
| D1-Q23 | A | A | Glue Catalog + Lake Formation for discovery |
| D1-Q24 | B | I | Data Wrangler target leakage analysis |
| D1-Q25 | B | F | Data leakage definition |
| D1-Q26 | A, C | I | NLP preprocessing (tokenization, stopwords) |
| D1-Q27 | A | A | Healthcare data harmonization + privacy |
| D1-Q28 | B | I | Hierarchical categorical encoding |
| D1-Q29 | A | F | Feature normalization / standardization |
| D1-Q30 | B | I | Zip codes as categorical, not numeric |
| D1-Q31 | A | A | Apache Iceberg for unified batch + stream |
| D1-Q32 | A | I | PCA for dimensionality reduction |
| D1-Q33 | A | I | Data augmentation for small image datasets |
| D1-Q34 | A | F | Amazon Macie for PII discovery |
| D1-Q35 | A | A | Multi-group Feature Store design |
| D1-Q36 | A | I | Stratified k-fold for imbalanced evaluation |
| D1-Q37 | A | I | Comprehend for address entity extraction |
| D1-Q38 | B | F | Parquet advantages over CSV |
| D1-Q39 | A | A | Distributed SageMaker Processing |
| D1-Q40 | A | I | Pipeline Quality Check step for validation |
| D1-Q41 | B | F | SageMaker Processing purpose |
| D1-Q42 | A | I | Deduplication by keeping most recent record |
| D1-Q43 | A | A | Multilingual embeddings for NLP |
| D1-Q44 | B | I | XGBoost robustness to correlated features |
| D1-Q45 | B | F | Data Wrangler export to Pipeline |
| D1-Q46 | A | A | Glue FindMatches for entity resolution |
| D1-Q47 | A | I | Glue Streaming ETL for MSK |
| D1-Q48 | A | F | Feature drift definition |
| D1-Q49 | A | I | Transformer embeddings for long text |
| D1-Q50 | A | A | Multimodal data prep (Textract + Rekognition) |
| D1-Q51 | A | I | Bimodal distribution investigation |
| D1-Q52 | A | F | SageMaker Processing Spark support |
| D1-Q53 | A, B | A | Reproducibility (Git + Pipelines lineage) |
| D1-Q54 | A | I | Data Wrangler missing value handling |
| D1-Q55 | A | I | Deequ / Model Monitor constraint validation |
| D1-Q56 | A | A | Lake Formation + IAM for feature access |

---


## Domain 2: ML Model Development (52 Questions)

| # | Answer | Difficulty | Key Topic |
|---|--------|-----------|-----------|
| D2-Q1 | B | I | Hugging Face fine-tuning for text classification |
| D2-Q2 | B | I | SageMaker distributed data parallel |
| D2-Q3 | B | F | Factorization Machines for recommendations |
| D2-Q4 | B | I | Bayesian optimization for HPO |
| D2-Q5 | B | I | Bedrock Knowledge Bases for RAG |
| D2-Q6 | A, C | I | Dropout + L2 for overfitting |
| D2-Q7 | C | F | Recall for minimizing false negatives |
| D2-Q8 | C | I | Bedrock fine-tuning vs continued pre-training |
| D2-Q9 | B | F | Validation set purpose |
| D2-Q10 | B | I | Transfer learning with limited data |
| D2-Q11 | B | A | DeepAR for multi-time-series forecasting |
| D2-Q12 | B | F | Data parallelism vs model parallelism |
| D2-Q13 | B | I | SageMaker Autopilot capabilities |
| D2-Q14 | A | A | LoRA for memory-efficient fine-tuning |
| D2-Q15 | B | F | RMSE for regression evaluation |
| D2-Q16 | B | I | scale_pos_weight for class imbalance |
| D2-Q17 | B | I | Continued pre-training for domain knowledge |
| D2-Q18 | B | A | Sigmoid + BCE for multi-label classification |
| D2-Q19 | A | F | BlazingText capabilities |
| D2-Q20 | B | I | AUC-ROC interpretation |
| D2-Q21 | C | A | Comprehend for content moderation |
| D2-Q22 | B | I | Underfitting diagnosis |
| D2-Q23 | A | F | Random Cut Forest for anomaly detection |
| D2-Q24 | A | A | Focal loss + hard mining for rare events |
| D2-Q25 | A | I | SageMaker Script Mode for PyTorch |
| D2-Q26 | B | I | PR-AUC for imbalanced datasets |
| D2-Q27 | B | F | Early stopping definition |
| D2-Q28 | A | I | Autopilot for quick feasibility |
| D2-Q29 | A | A | WGAN for mode collapse |
| D2-Q30 | A | F | LDA for topic modeling |
| D2-Q31 | A | I | XGBoost interpretability + performance |
| D2-Q32 | A | I | SageMaker Experiments capabilities |
| D2-Q33 | C | A | FastFile Mode for large datasets |
| D2-Q34 | B | F | Bias-variance tradeoff |
| D2-Q35 | A | I | Multilingual transformer zero-shot transfer |
| D2-Q36 | B | I | Logarithmic scaling for learning rate |
| D2-Q37 | A | A | Multi-modal model architecture |
| D2-Q38 | A | F | Gradient descent definition |
| D2-Q39 | A | I | Clarify SHAP for individual explanations |
| D2-Q40 | A | A | XGBoost vs deep learning for tabular |
| D2-Q41 | B | I | Bedrock model evaluation for selection |
| D2-Q42 | A | F | Learning rate schedule purpose |
| D2-Q43 | A | I | Test-production distribution mismatch |
| D2-Q44 | A | A | Probability calibration (Platt/isotonic) |
| D2-Q45 | A | I | Built-in vs BYOC XGBoost |
| D2-Q46 | A | F | K-fold cross-validation |
| D2-Q47 | B | I | Gradual unfreezing for fine-tuning |
| D2-Q48 | A | A | CNN embeddings for near-duplicate detection |
| D2-Q49 | A | I | Bedrock Guardrails for prompt injection |
| D2-Q50 | A | F | Batch norm vs layer norm |
| D2-Q51 | A | I | Feature scaling for k-NN |
| D2-Q52 | A | A | Focal loss + curriculum for rare critical cases |

---


## Domain 3: Deployment and Orchestration of ML Workflows (44 Questions)

| # | Answer | Difficulty | Key Topic |
|---|--------|-----------|-----------|
| D3-Q1 | B | I | Auto Scaling for real-time endpoints |
| D3-Q2 | A | A | Model Registry + Pipelines CI/CD + canary |
| D3-Q3 | A, C | I | Neo compilation + quantization |
| D3-Q4 | C | I | Multi-Container Endpoint direct invocation |
| D3-Q5 | B | I | SageMaker Pipelines condition steps |
| D3-Q6 | B | I | Production variants for A/B testing |
| D3-Q7 | A | A | LMI + tensor parallelism for large models |
| D3-Q8 | A | I | EventBridge + S3 events for pipeline triggers |
| D3-Q9 | A | F | Real-time vs Batch Transform |
| D3-Q10 | B | I | Async Inference for long-running requests |
| D3-Q11 | A | F | Inference Pipeline definition |
| D3-Q12 | C | A | Distributed training for pipeline speedup |
| D3-Q13 | A | I | Inference Pipeline serial containers |
| D3-Q14 | A | F | Model Registry purpose |
| D3-Q15 | A | I | Canary deployment with auto-rollback |
| D3-Q16 | A | A | Multi-Model Endpoint for 10K models |
| D3-Q17 | A | F | Serverless scale-to-zero |
| D3-Q18 | A | I | ConditionStep for conditional logic |
| D3-Q19 | A | I | Model Registry for rollback |
| D3-Q20 | A | A | Custom Docker container for CUDA libs |
| D3-Q21 | A | F | InvocationsPerInstance scaling metric |
| D3-Q22 | A | I | Bedrock Agents Action Groups |
| D3-Q23 | A | I | Shadow variant for safe testing |
| D3-Q24 | A | A | Inference Components for multi-framework |
| D3-Q25 | B | F | Max 15 containers in Inference Pipeline |
| D3-Q26 | A | I | Async Inference for concurrent long tasks |
| D3-Q27 | A | I | SageMaker Neo for multi-platform compile |
| D3-Q28 | A | A | Step Functions for complex orchestration |
| D3-Q29 | A, B | F | CloudWatch endpoint metrics |
| D3-Q30 | A | I | Custom inference.py handler functions |
| D3-Q31 | A | I | Pipeline step caching invalidation |
| D3-Q32 | A | A | Same artifact for real-time + batch |
| D3-Q33 | A | I | Deployment guardrails auto-rollback |
| D3-Q34 | A | F | Deep Learning Containers (DLCs) |
| D3-Q35 | A | I | Model Package in Registry |
| D3-Q36 | A | A | Response streaming for LLMs |
| D3-Q37 | A | I | VPC endpoint deployment for private DB |
| D3-Q38 | A | F | Warm pools definition |
| D3-Q39 | A | A | Multi-account MLOps architecture |
| D3-Q40 | A, C | I | Batch Transform throughput optimization |
| D3-Q41 | A | I | Dynamic batching for variable-length input |
| D3-Q42 | A | F | Inference Recommender purpose |
| D3-Q43 | A | A | Dual-access (VPC + API Gateway) |
| D3-Q44 | A | I | ProcessingStep for custom containers |

---


## Domain 4: ML Solution Monitoring, Maintenance, and Security (48 Questions)

| # | Answer | Difficulty | Key Topic |
|---|--------|-----------|-----------|
| D4-Q1 | A | I | Model Monitor Data Quality for drift |
| D4-Q2 | A | I | Clarify for bias + explainability |
| D4-Q3 | A | A | VPC + encryption complete security |
| D4-Q4 | A | I | Model Registry + IAM + CloudTrail governance |
| D4-Q5 | A | I | Model Quality for concept drift |
| D4-Q6 | A | I | Savings Plans + Serverless cost optimization |
| D4-Q7 | A | I | Lake Formation for PII access control |
| D4-Q8 | A, B | I | CloudWatch diagnostics + Auto Scaling |
| D4-Q9 | A | A | ML Lineage + Registry + CloudTrail audit |
| D4-Q10 | B | I | Clarify for proxy bias detection |
| D4-Q11 | A | F | Four types of Model Monitor |
| D4-Q12 | A | I | Comprehensive 4-type monitoring config |
| D4-Q13 | A | F | Model Monitor baseline definition |
| D4-Q14 | A | A | Feature Attribution Drift as leading indicator |
| D4-Q15 | A | I | KMS + HTTPS for encryption |
| D4-Q16 | B | F | CloudTrail for API audit |
| D4-Q17 | A | I | Performance-based retraining triggers |
| D4-Q18 | A | A | Least-privilege IAM per role |
| D4-Q19 | A | F | Data drift vs concept drift |
| D4-Q20 | A | I | VPC private subnet for notebook isolation |
| D4-Q21 | A | I | Confidence threshold + human-in-the-loop |
| D4-Q22 | A | A | HIPAA-compliant architecture |
| D4-Q23 | A | F | Disparate Impact bias metric |
| D4-Q24 | A | I | Investigate drift before acting |
| D4-Q25 | A | I | Resource tags + Cost Explorer per project |
| D4-Q26 | A | A | Champion-Challenger refresh strategy |
| D4-Q27 | A | F | Pre-training bias metrics (data-level) |
| D4-Q28 | A | I | CloudWatch alarm for 5-minute alerting |
| D4-Q29 | A | I | Least-privilege scoped IAM policy |
| D4-Q30 | A | A | Multi-timescale monitoring architecture |
| D4-Q31 | A | F | Model Monitor schedule definition |
| D4-Q32 | A | I | Data Capture for inference logging |
| D4-Q33 | A | A | Model Cards + full governance for banking |
| D4-Q34 | A | I | PII incident response sequence |
| D4-Q35 | A | F | Model Card documentation purpose |
| D4-Q36 | A | I | Bedrock Guardrails multi-layer config |
| D4-Q37 | A, B | I | CloudWatch Logs + Debugger for failures |
| D4-Q38 | A | A | Model Registry daily versioning strategy |
| D4-Q39 | A | I | Clarify workflow for hiring fairness |
| D4-Q40 | A | F | VPC endpoints (PrivateLink) purpose |
| D4-Q41 | A | I | Data-driven retraining frequency |
| D4-Q42 | A | A | Retrospective explainability architecture |
| D4-Q43 | A | I | S3 versioning + lineage for data versions |
| D4-Q44 | A | F | 5XX error interpretation |
| D4-Q45 | A | I | Rigorous A/B testing with statistics |
| D4-Q46 | A | A | Multi-tenant SageMaker isolation |
| D4-Q47 | A | I | KMS + bucket policy for model IP |
| D4-Q48 | A | I | Custom CloudWatch metric for rollback |

---



# STUDY GUIDE AND EXAM STRATEGIES

---

## Top 15 Services to Master

| Service | Why It Matters |
|---------|---------------|
| **Amazon SageMaker** (all sub-services) | 60%+ of exam questions involve SageMaker |
| **Amazon Bedrock** | RAG, Agents, Guardrails, fine-tuning, model eval |
| **AWS Glue** | ETL, Crawlers, Data Catalog, Streaming ETL |
| **SageMaker Model Monitor** | All 4 monitoring types (Data/Model/Bias/Attribution) |
| **SageMaker Pipelines** | ML CI/CD, conditional logic, step types |
| **SageMaker Feature Store** | Online/offline stores, training-serving consistency |
| **SageMaker Clarify** | Bias metrics (pre/post training), SHAP explainability |
| **SageMaker Model Registry** | Versioning, approval workflows, governance |
| **Amazon EventBridge** | Event-driven pipeline triggers |
| **AWS IAM** | Least-privilege, execution roles, resource policies |
| **AWS KMS** | Encryption at rest, key management |
| **Amazon CloudWatch** | Metrics, alarms, Auto Scaling |
| **AWS CloudTrail** | API audit trail, compliance |
| **AWS Lake Formation** | Fine-grained data access, column-level security |
| **Amazon Kinesis** | Real-time streaming data processing |

---

## Key Concepts to Understand Deeply

### 1. Training-Serving Skew
- What it is: Features at inference differ from training due to different computation code/pipelines.
- Prevention: Single feature computation path, Feature Store, Inference Pipelines.

### 2. Data Drift vs Concept Drift
- Data drift: P(X) changes → Data Quality monitoring detects.
- Concept drift: P(Y|X) changes → Model Quality monitoring detects (needs ground truth).

### 3. Deployment Strategies
- **Canary**: Gradual traffic shift with auto-rollback.
- **Blue/Green**: Instant switch between environments.
- **A/B Testing**: Statistical comparison of model variants.
- **Shadow**: Test without user impact.

### 4. SageMaker Endpoint Types
- **Real-time**: Low latency, persistent, auto-scalable.
- **Serverless**: Scale to zero, cold starts, intermittent traffic.
- **Async**: Long-running (up to 1 hour), queued, S3 output.
- **Batch Transform**: Offline, large datasets, no persistent infra.

### 5. Model Monitor Types
- **Data Quality**: Statistical drift in input features.
- **Model Quality**: Prediction accuracy vs ground truth.
- **Bias Drift**: Fairness metrics changing over time.
- **Feature Attribution**: SHAP value drift (leading indicator).

### 6. Bedrock Customization Spectrum
- **Prompt Engineering**: No training, immediate, cheapest.
- **RAG (Knowledge Bases)**: Add external knowledge at runtime.
- **Continued Pre-training**: Domain vocabulary/knowledge (unlabeled data).
- **Fine-tuning**: Specific behavior/style (labeled pairs).

---

## Exam Day Tips

1. **Read constraints carefully** — cost, latency, operational overhead, security requirements narrow the answer.
2. **Eliminate obviously wrong answers first** — usually 1-2 are clearly wrong.
3. **"MOST appropriate" / "BEST"** — multiple answers may work; pick the one that best fits ALL constraints.
4. **Watch for "Select TWO"** — read the question format carefully.
5. **AWS services have specific purposes** — don't use a general service when a purpose-built one exists.
6. **Managed > Self-managed** — AWS typically favors managed services as correct answers.
7. **Security questions**: Think defense-in-depth (multiple layers, not single measures).
8. **Cost questions**: Consider operational costs too, not just compute pricing.

---

## Difficulty Distribution in This Bank

| Difficulty | Count | Percentage |
|-----------|-------|------------|
| Foundation (F) | 52 | 26% |
| Intermediate (I) | 104 | 52% |
| Advanced (A) | 44 | 22% |
| **Total** | **200** | **100%** |

---

## How to Use This Question Bank

1. **First Pass**: Answer all Foundation (F) questions. Score yourself. Review weak areas.
2. **Second Pass**: Answer all Intermediate (I) questions. These mirror actual exam difficulty.
3. **Third Pass**: Answer Advanced (A) questions. These stretch beyond exam difficulty to deepen understanding.
4. **Timed Practice**: Select 65 questions randomly across all domains. Complete in 170 minutes.
5. **Targeted Review**: Focus on domains where you score below 80%.

---

## Passing Score Estimation

| Your Score | Assessment |
|-----------|-----------|
| 90-100% | Well prepared — likely to pass comfortably |
| 80-89% | Good preparation — should pass |
| 70-79% | Borderline — review weak domains |
| 60-69% | More study needed — focus on fundamentals |
| Below 60% | Significant preparation required |

---

*Question bank created for study purposes. Based on the AWS MLA-C01 exam guide domains and publicly available exam topic information. Questions are original and designed to test concepts at exam level.*

*Sources: [AWS Certification Exam Guide](https://docs.aws.amazon.com/aws-certification/latest/examguides/machine-learning-engineer-associate-01.html), [AWS Certification Page](https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/)*



---

# READING MATERIALS & STUDY RESOURCES

---

## Official AWS Documentation (FREE — Primary Study Sources)

### Core Service Documentation

| Service | Documentation URL | Exam Relevance |
|---------|------------------|----------------|
| **Amazon SageMaker AI** | [docs.aws.amazon.com/sagemaker](https://docs.aws.amazon.com/sagemaker/latest/dg/) | 60%+ of questions |
| **Amazon Bedrock** | [docs.aws.amazon.com/bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html) | RAG, Agents, Guardrails, fine-tuning |
| **AWS Glue** | [docs.aws.amazon.com/glue](https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html) | ETL, Crawlers, Data Catalog |
| **Amazon Kinesis** | [docs.aws.amazon.com/kinesis](https://docs.aws.amazon.com/kinesis/latest/dev/introduction.html) | Streaming data pipelines |
| **AWS Lake Formation** | [docs.aws.amazon.com/lake-formation](https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html) | Data governance, fine-grained access |
| **Amazon EventBridge** | [docs.aws.amazon.com/eventbridge](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html) | Event-driven ML workflows |
| **AWS Step Functions** | [docs.aws.amazon.com/step-functions](https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html) | ML workflow orchestration |

### SageMaker Sub-Service Deep Dives (CRITICAL)

| Topic | Documentation | Domain |
|-------|--------------|--------|
| SageMaker Pipelines | [Pipelines Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines.html) | D3 |
| SageMaker Feature Store | [Feature Store Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html) | D1 |
| SageMaker Model Monitor | [Model Monitor Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html) | D4 |
| SageMaker Clarify | [Clarify Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-configure-processing-jobs.html) | D4 |
| SageMaker Model Registry | [Model Registry Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html) | D3, D4 |
| SageMaker Endpoints | [Inference Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html) | D3 |
| SageMaker Data Wrangler | [Data Wrangler Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html) | D1 |
| SageMaker Experiments | [Experiments Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/experiments.html) | D2 |
| Built-in Algorithms | [Algorithms Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html) | D2 |
| Distributed Training | [Distributed Training](https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html) | D2 |
| Large Model Inference | [LMI Containers](https://docs.aws.amazon.com/sagemaker/latest/dg/large-model-inference.html) | D3 |

---

## AWS Whitepapers & Architecture Guides (FREE)

| Whitepaper | URL | Topics Covered |
|-----------|-----|----------------|
| **Well-Architected ML Lens** | [ML Lens](https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lens.html) | End-to-end ML best practices across all 6 pillars |
| **Well-Architected Generative AI Lens** | [GenAI Lens](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html) | Bedrock architecture patterns |
| **MLOps Foundation Roadmap** | [AWS MLOps](https://docs.aws.amazon.com/whitepapers/latest/mlops-foundations/mlops-foundations.html) | CI/CD for ML, model governance |
| **SageMaker Best Practices** | [Best Practices](https://docs.aws.amazon.com/sagemaker/latest/dg/best-practices.html) | Production ML on SageMaker |

---

## AWS Skill Builder Courses (FREE Tier Available)

### Exam Prep Plan (Recommended Starting Point)

| Course | Type | Duration |
|--------|------|----------|
| **Exam Prep: AWS ML Engineer – Associate (MLA-C01)** | [AWS Skill Builder](https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/) | ~20 hours |
| **ML Engineer Associate Learning Plan** | [Learning Plan](https://aws.amazon.com/ai/learn/machine-learning-specialist/) | ~40 hours |
| **ML Engineer Associate Curriculum Overview** | [Free Course](https://explore.skillbuilder.aws/) | 2 hours |

### Individual Courses (Domain-Specific)

| Domain | Course Name | Focus |
|--------|-------------|-------|
| D1 | Data Engineering on AWS | Glue, Kinesis, data pipelines |
| D1 | Feature Engineering on AWS | Feature Store, transformations |
| D2 | Developing ML Solutions with SageMaker | Model building, training |
| D2 | Generative AI with Amazon Bedrock | Foundation models, RAG |
| D3 | Deploying ML Models | Endpoints, deployment strategies |
| D3 | Machine Learning Engineering on AWS | [Classroom](https://aws.amazon.com/training/classroom/machine-learning-engineering-aws/) — 3-day course |
| D4 | MLOps Engineering on AWS | [Classroom](https://aws.amazon.com/training/classroom/mlops-engineering-on-aws/) — 3-day course |
| D4 | Monitoring ML Models | Model Monitor, Clarify |

---

## AWS Classroom Training (Paid — Instructor-Led)

| Course | Duration | Price | Relevance |
|--------|----------|-------|-----------|
| [Machine Learning Engineering on AWS](https://aws.amazon.com/training/classroom/machine-learning-engineering-aws/) | 3 days | ~$2,100 | Covers all 4 domains hands-on |
| [MLOps Engineering on AWS](https://aws.amazon.com/training/classroom/mlops-engineering-on-aws/) | 3 days | ~$2,100 | D3 + D4 deep dive |
| [Exam Prep Classroom: MLA-C01](https://aws.amazon.com/training/classroom/exam-prep-aws-certified-machine-learning-engineer-associate-mla-c01/) | 1 day | ~$700 | Exam-specific preparation |

---

## Books

| Title | Author/Publisher | Year | Coverage |
|-------|-----------------|------|----------|
| **AWS Certified Machine Learning Engineer Study Guide: Associate (MLA-C01)** | Wiley (Sybex) | 2025 | Complete exam guide with practice tests |
| **Machine Learning Engineering on AWS** | Packt Publishing | 2024 | SageMaker + MLOps practical |
| **Hands-On Machine Learning on AWS** | O'Reilly | 2024 | Hands-on SageMaker projects |

---

## Video Courses (Third-Party)

| Platform | Course | Duration | Rating |
|----------|--------|----------|--------|
| **Udemy** | [AWS ML Engineer Associate (MLA-C01) 2026](https://www.udemy.com/course/aws-ml-engineer-associate-mla-c01/) | ~35 hours | Comprehensive |
| **Coursera** | [AWS: Machine Learning & MLOps Foundations](https://www.coursera.org/learn/aws-machine-learning--mlops-foundations) | ~3 hours | Foundation level |
| **Pluralsight** | [AWS Machine Learning Engineer - Associate](https://www.pluralsight.com/resources/blog/cloud/MLA-C01-AWS-machine-learning-engineer-associate) | Path-based | Multi-course path |
| **A Cloud Guru** | AWS ML Engineer Associate | ~30 hours | Scenario-based |

---

## Hands-On Practice Labs

| Resource | Type | Cost |
|----------|------|------|
| **AWS Skill Builder Labs** | Managed AWS sandbox environments | Free tier / $29/month |
| **SageMaker Studio Lab** | Free notebook environment | Free |
| **AWS Free Tier** | Hands-on with real services | Free (within limits) |
| **SageMaker Examples** | [GitHub - Official notebooks](https://github.com/aws/amazon-sagemaker-examples) | Free |
| **Bedrock Workshop** | [GitHub - Bedrock samples](https://github.com/aws-samples/amazon-bedrock-workshop) | Free |

---

## Community & Blog Resources

| Resource | URL | Best For |
|----------|-----|----------|
| **Jayendra's Blog (MLA-C01 Path)** | [jayendrapatil.com](https://jayendrapatil.com/aws-certified-machine-learning-engineer-associate-mla-c01-exam-learning-path) | Structured learning path |
| **AWS Community Article** | [How to Prepare for MLA-C01](https://community.aws/content/2oD5AKNdWtmdtdauwwVFECcNJlj/how-to-prepare-for-aws-certified-machine-learning-engineer-associate) | Exam strategy tips |
| **AWS Machine Learning Blog** | [aws.amazon.com/blogs/machine-learning](https://aws.amazon.com/blogs/machine-learning/) | Latest service features |
| **AWS Architecture Blog** | [aws.amazon.com/blogs/architecture](https://aws.amazon.com/blogs/architecture/) | ML architecture patterns |
| **Last Week in AWS** | Newsletter | Stay current with AWS changes |

---

## Reading Materials by Domain

### Domain 1: Data Preparation (28%)

**Must Read:**
1. [SageMaker Feature Store Developer Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html)
2. [AWS Glue Developer Guide — ETL](https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl.html)
3. [SageMaker Data Wrangler Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html)
4. [SageMaker Processing Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/processing-job.html)
5. [Amazon Kinesis Data Analytics (Flink)](https://docs.aws.amazon.com/kinesisanalytics/latest/java/what-is.html)

**Supplementary:**
- Apache Parquet format specification
- SMOTE and data imbalance techniques
- Feature engineering for ML (O'Reilly)

---

### Domain 2: ML Model Development (26%)

**Must Read:**
1. [SageMaker Built-in Algorithms](https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html) — XGBoost, BlazingText, DeepAR, RCF, FM, etc.
2. [Amazon Bedrock User Guide](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html)
3. [Bedrock Knowledge Bases (RAG)](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)
4. [SageMaker Automatic Model Tuning](https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning.html)
5. [Hugging Face on SageMaker](https://huggingface.co/docs/sagemaker/en/index)
6. [SageMaker Distributed Training](https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html)

**Supplementary:**
- "Hands-On Machine Learning" by Aurélien Géron (Chapters on model evaluation, regularization)
- Transfer learning concepts (fine-tuning, feature extraction)
- Evaluation metrics deep dive (precision, recall, F1, AUC, RMSE)

---

### Domain 3: Deployment & Orchestration (22%)

**Must Read:**
1. [SageMaker Deployment Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html) — All endpoint types
2. [SageMaker Pipelines](https://docs.aws.amazon.com/sagemaker/latest/dg/pipelines.html)
3. [SageMaker Model Registry](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html)
4. [Inference Pipeline](https://docs.aws.amazon.com/sagemaker/latest/dg/inference-pipelines.html)
5. [Auto Scaling Endpoints](https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling.html)
6. [Large Model Inference Containers](https://docs.aws.amazon.com/sagemaker/latest/dg/large-model-inference.html)

**Supplementary:**
- SageMaker Neo compilation
- Canary/Blue-Green deployment patterns
- Bedrock Agents with Action Groups

---

### Domain 4: Monitoring, Maintenance & Security (24%)

**Must Read:**
1. [SageMaker Model Monitor](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html) — All 4 monitor types
2. [SageMaker Clarify](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-configure-processing-jobs.html)
3. [SageMaker Security Guide](https://docs.aws.amazon.com/sagemaker/latest/dg/security.html)
4. [VPC Configuration for SageMaker](https://docs.aws.amazon.com/sagemaker/latest/dg/infrastructure-connect-to-resources.html)
5. [AWS CloudTrail for SageMaker](https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html)
6. [SageMaker Model Cards](https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html)

**Supplementary:**
- AWS Well-Architected ML Lens (Security pillar)
- HIPAA compliance on AWS
- Responsible AI practices (fairness, explainability)
- Data drift vs concept drift technical papers

---

## Recommended 4-Week Study Plan

### Week 1: Domain 1 — Data Preparation
- Read: Feature Store, Glue, Data Wrangler docs
- Practice: D1 questions in this bank (56 questions)
- Hands-on: Build a Glue ETL pipeline, ingest to Feature Store
- Lab: SageMaker Processing job with Spark

### Week 2: Domain 2 — Model Development
- Read: Built-in algorithms, Bedrock, distributed training docs
- Practice: D2 questions (52 questions)
- Hands-on: Train XGBoost with HPO, fine-tune Hugging Face model
- Lab: Build RAG with Bedrock Knowledge Bases

### Week 3: Domain 3 — Deployment & Orchestration
- Read: Deployment guide, Pipelines, Model Registry docs
- Practice: D3 questions (44 questions)
- Hands-on: Deploy real-time endpoint with Auto Scaling, build a Pipeline
- Lab: Canary deployment with production variants

### Week 4: Domain 4 — Monitoring & Security + Review
- Read: Model Monitor, Clarify, security docs
- Practice: D4 questions (48 questions) + Full 65-question timed practice
- Hands-on: Configure Model Monitor, run Clarify bias analysis
- Review: Weak areas from timed practice

---

## Quick Reference Cards

### Service Selection Decision Tree

```
Need to INGEST data?
├── Streaming → Kinesis Data Streams / MSK
├── Batch from DB → Glue JDBC / DMS
└── Batch from S3 → Glue ETL / Processing

Need to TRANSFORM data?
├── Visual/low-code → Data Wrangler
├── Large-scale ETL → Glue ETL / EMR
├── ML-specific processing → SageMaker Processing
└── Streaming transforms → Kinesis Data Analytics (Flink)

Need to STORE features?
├── Real-time + batch → Feature Store (online + offline)
├── Metadata catalog → Glue Data Catalog
└── Governed access → Lake Formation

Need to TRAIN a model?
├── Quick AutoML → Autopilot
├── Built-in algorithm → SageMaker Training (built-in)
├── Custom code → Script Mode (PyTorch/TF Estimator)
├── Foundation model customization → Bedrock (fine-tune / CPT)
└── Distributed → Data Parallel or Model Parallel library

Need to DEPLOY a model?
├── Low-latency real-time → Real-time Endpoint
├── Scale to zero → Serverless Inference
├── Long processing (>60s) → Async Inference
├── Large offline dataset → Batch Transform
├── Very large model (>1 GPU) → LMI Container
├── Multiple models, same framework → Multi-Model Endpoint
├── Multiple models, different frameworks → Multi-Container / Inference Components
└── Serial processing (pre→model→post) → Inference Pipeline

Need to MONITOR?
├── Data distribution changes → Data Quality Monitor
├── Accuracy degradation → Model Quality Monitor
├── Fairness degradation → Bias Drift Monitor
├── Feature importance changes → Feature Attribution Monitor
├── Infrastructure metrics → CloudWatch
└── Bias + Explainability → SageMaker Clarify
```

---

*Sources: AWS official documentation, AWS Skill Builder, AWS Training & Certification blog, AWS Well-Architected Framework. Content was rephrased for compliance with licensing restrictions.*
