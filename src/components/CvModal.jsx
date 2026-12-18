import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { HERO } from '../data/content';
import { CloseIcon, DownloadIcon } from './Icons';

export default function CvModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae Preview"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-canvas/85 p-2 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
      >
        {/* Modal toolbar */}
        <div className="flex items-center justify-between border-b border-line bg-surface px-3 py-2.5 sm:px-6 sm:py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
            <span className="font-mono text-[11px] text-ink sm:text-xs">
              ahmed-salama-cv.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={HERO.cvUrl}
              download="Ahmed-Elsayed-Salama-CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-md bg-teal px-2.5 py-1.5 font-mono text-[11px] font-medium text-canvas transition-colors hover:bg-teal/90 sm:px-3 sm:text-xs"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex items-center justify-center rounded-md border border-line bg-canvas/70 p-1.5 text-muted transition-colors hover:border-teal/50 hover:text-ink"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Exact 1-page CV sheet — preserves laptop/A4 row alignment on mobile */}
        <div className="overflow-y-auto bg-white p-4 text-[#111827] sm:p-9">
          <header className="pb-2.5 text-center sm:pb-3">
            <h2 className="text-lg font-bold tracking-tight text-[#0F172A] sm:text-2xl">
              Ahmed Elsayed Salama
            </h2>
            <p className="mt-1 text-[11px] text-[#1E293B] sm:text-xs">
              Alexandria, Egypt | 01070873354 | ahmedesalama6@gmail.com
            </p>
            <p className="mt-0.5 text-[11px] text-[#1D4ED8] sm:text-xs">
              <a
                href={HERO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#1E40AF]"
              >
                linkedin.com/in/ahmed-elsayed-salama-
              </a>
              <span className="mx-1.5 text-[#475569]">|</span>
              <a
                href={HERO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#1E40AF]"
              >
                github.com/AhmedSalama6
              </a>
            </p>
          </header>

          {/* PROFILE */}
          <section className="mt-2.5 sm:mt-3">
            <h3 className="border-b border-[#0F172A] pb-0.5 text-[11px] font-bold tracking-wide text-[#0F172A] uppercase sm:text-xs">
              Profile
            </h3>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#1F2937] sm:text-xs">
              Junior Data Scientist / Junior Data Engineer with hands-on experience delivering data-driven university projects from raw data to insights. Built data pipelines, performed data cleaning and analysis, and developed basic predictive models. Strong skills in Python, SQL, ETL workflows and applied statistics.
            </p>
          </section>

          {/* EDUCATION */}
          <section className="mt-3 sm:mt-3.5">
            <h3 className="border-b border-[#0F172A] pb-0.5 text-[11px] font-bold tracking-wide text-[#0F172A] uppercase sm:text-xs">
              Education
            </h3>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#0F172A] sm:text-xs">
                  Alexandria University, Faculty of Computers and Data Science
                </p>
                <p className="text-[11px] text-[#1F2937] sm:text-xs">
                  Bachelor&rsquo;s degree, Computing and Data Science | CGPA: 3.40 (Very Good)
                </p>
              </div>
              <span className="shrink-0 text-[10px] text-[#475569] sm:text-xs">
                Oct 2024 – Present
              </span>
            </div>
          </section>

          {/* EXPERIENCE & TRAINING */}
          <section className="mt-3 sm:mt-3.5">
            <h3 className="border-b border-[#0F172A] pb-0.5 text-[11px] font-bold tracking-wide text-[#0F172A] uppercase sm:text-xs">
              Experience &amp; Training
            </h3>

            <div className="mt-1.5 space-y-2.5">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[11px] font-bold text-[#0F172A] sm:text-xs">
                    Junior Data Engineer, Digital Egypt Pioneers Initiative (DEPI), MCIT
                  </p>
                  <span className="shrink-0 text-[10px] text-[#475569] sm:text-xs">
                    Nov 2025 – Jul 2026
                  </span>
                </div>
                <ul className="mt-1 list-disc pl-4 text-[11px] leading-relaxed text-[#1F2937] sm:pl-5 sm:text-xs">
                  <li>
                    Completed hands-on data engineering training: data cleaning and transformation with Python and SQL, ETL/ELT pipelines, data warehousing, big data and cloud-based orchestration tools.
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[11px] font-bold text-[#0F172A] sm:text-xs">
                    Advanced Data Science Course, TechTrek
                  </p>
                  <span className="shrink-0 text-[10px] text-[#475569] sm:text-xs">
                    Jul 2026 – Sep 2026
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-relaxed text-[#1F2937] sm:pl-5 sm:text-xs">
                  <li>
                    Data and machine learning: Python, statistics, EDA, advanced SQL, regression and classification models, XGBoost tuning, model evaluation and a capstone project.
                  </li>
                  <li>
                    Advanced topics: deep learning and NLP and PySpark, generative and agentic AI, and an enterprise capstone.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* PROJECTS */}
          <section className="mt-3 sm:mt-3.5">
            <h3 className="border-b border-[#0F172A] pb-0.5 text-[11px] font-bold tracking-wide text-[#0F172A] uppercase sm:text-xs">
              Projects
            </h3>

            <div className="mt-1.5 space-y-2.5 sm:space-y-3">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[11px] font-bold text-[#0F172A] sm:text-xs">
                    E-Commerce Return Prediction{' '}
                    <span className="font-normal text-[#475569]">|</span>{' '}
                    <a
                      href="https://github.com/AhmedSalama6/ecommerce-order-cancellation-prediction.git"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-normal text-[#1D4ED8] underline"
                    >
                      GitHub
                    </a>
                  </p>
                  <span className="shrink-0 text-[10px] text-[#475569] sm:text-xs">
                    2026
                  </span>
                </div>
                <p className="text-[11px] italic text-[#1F2937] sm:text-xs">
                  Role: Machine Learning
                </p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-relaxed text-[#1F2937] sm:pl-5 sm:text-xs">
                  <li>
                    Built the machine learning workflow to predict cancelled/returned orders on the Olist Brazilian e-commerce dataset, where the target class was highly imbalanced.
                  </li>
                  <li>
                    Prepared model inputs through categorical encoding, feature scaling and a stratified train/test split.
                  </li>
                  <li>
                    Compared Logistic Regression, Decision Tree, Random Forest and KNN against a baseline using stratified 5-fold cross-validation and class weighting.
                  </li>
                  <li>
                    Tuned Random Forest with GridSearchCV and evaluated it with precision, recall, F1-score, ROC-AUC and a confusion matrix.
                  </li>
                  <li>
                    Analyzed feature importance and exported the trained model with Joblib.
                  </li>
                </ul>
                <p className="mt-1 text-[11px] text-[#1F2937] sm:text-xs">
                  <span className="italic">Tools:</span> Python, Pandas, NumPy, Scikit-learn, Matplotlib, Plotly, Joblib
                </p>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[11px] font-bold text-[#0F172A] sm:text-xs">
                    Retail Data Engineering Pipeline on Microsoft Azure{' '}
                    <span className="font-normal text-[#475569]">|</span>{' '}
                    <a
                      href="https://github.com/AhmedSalama6/Retail-Data-Engineering-on-Azure"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-normal text-[#1D4ED8] underline"
                    >
                      GitHub
                    </a>
                  </p>
                  <span className="shrink-0 text-[10px] text-[#475569] sm:text-xs">
                    2026
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-relaxed text-[#1F2937] sm:pl-5 sm:text-xs">
                  <li>
                    Designed and implemented an end-to-end cloud pipeline that takes raw retail CSV data from Azure Data Lake Storage Gen2 through to business reporting.
                  </li>
                  <li>
                    Cleaned and transformed the data with PySpark: removed duplicates, imputed missing values, corrected data types and added derived date fields.
                  </li>
                  <li>
                    Stored the curated data in Parquet format and exposed it to Synapse through external tables.
                  </li>
                  <li>
                    Modeled a Star Schema in a Dedicated SQL Pool with a sales fact table and customer, product, date and order dimensions.
                  </li>
                  <li>
                    Built Power BI dashboards analyzing revenue trends, product categories and brands, ratings and customer segments.
                  </li>
                </ul>
                <p className="mt-1 text-[11px] text-[#1F2937] sm:text-xs">
                  <span className="italic">Tools:</span> Azure Synapse Analytics, Synapse Pipelines, ADLS Gen2, PySpark, SQL, Dedicated SQL Pool, Power BI
                </p>
              </div>
            </div>
          </section>

          {/* TECHNICAL SKILLS */}
          <section className="mt-3 sm:mt-3.5">
            <h3 className="border-b border-[#0F172A] pb-0.5 text-[11px] font-bold tracking-wide text-[#0F172A] uppercase sm:text-xs">
              Technical Skills
            </h3>
            <div className="mt-1.5 space-y-0.5 text-[11px] leading-relaxed text-[#1F2937] sm:text-xs">
              <p>
                <span className="font-bold text-[#0F172A]">Programming:</span> Python, SQL, Java, OOP, Data Structures and Algorithms
              </p>
              <p>
                <span className="font-bold text-[#0F172A]">Data Science:</span> NumPy, Pandas, Scikit-learn, Matplotlib, Seaborn, Plotly, EDA, statistics, linear algebra, regression, SVM, KNN, decision trees, Random Forest, XGBoost, cross-validation, ROC/AUC
              </p>
              <p>
                <span className="font-bold text-[#0F172A]">Data Engineering:</span> ETL/ELT, data warehousing, Star Schema, Medallion Architecture, Apache Spark (PySpark), Parquet
              </p>
              <p>
                <span className="font-bold text-[#0F172A]">Cloud:</span> Microsoft Azure (Synapse, ADLS Gen2, Event Hubs, Stream Analytics)
              </p>
              <p>
                <span className="font-bold text-[#0F172A]">Tools:</span> Git/GitHub, Power BI
              </p>
            </div>
          </section>

          {/* LANGUAGES */}
          <section className="mt-3 sm:mt-3.5">
            <h3 className="border-b border-[#0F172A] pb-0.5 text-[11px] font-bold tracking-wide text-[#0F172A] uppercase sm:text-xs">
              Languages
            </h3>
            <p className="mt-1.5 text-[11px] text-[#1F2937] sm:text-xs">
              Arabic: Native | English: Very Good
            </p>
          </section>
        </div>
      </div>
    </div>,
    document.body
  );
}
