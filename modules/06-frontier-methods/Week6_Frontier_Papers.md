# Week 6 frontier technology papers

[Open the practical Google Colab](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb)

For each paper, start with the social-science question and the matching row on the methods cheat sheet. Identify a conventional reference, the frontier component, the fixed test cases and budget, and two or more outcomes with their units. A within-model ablation isolates a component more directly than a comparison of whole systems. Record which comparison a paper actually made.

The first three entries have executable cells. They use published summary results and run on CPU. The other six are in the notebook’s reading table for designing a team comparison. The notebook does not run those six experiments.

## Prediction of human-coded frames

**Core lab, §§1–4, slides 19 and 21–26.** Fit a per-label majority rule from the training counts. Compare it with the published vision–language models on the same YouTube ads. Then switch similar-example retrieval off and on within one Qwen configuration.

Students compute pooled, equal-weighted and worst-frame F1, vary the example budget, and draw the radar and Pareto frontier. Table 3 gives 64.0 → 66.2 micro-F1 on YouTube and 59.1 → 70.5 on Facebook. These are separate within-platform comparisons.

Morio, G., Rowlands, H., Stammbach, D., Manning, C. D., & Henderson, P. (2025). A Multimodal Benchmark for Framing of Oil & Gas Advertising and Potential Greenwashing Detection. NeurIPS 38. §2.2 and Tables 2–4. https://doi.org/10.52202/085713-2956

## Measurement and multi-agent coding

**Executable transfer, §5 and slide 19.** Compare GPT-4o before and after agents discuss their coding decisions, using the seven tasks in Tables 4 and 2. Both conditions use the same language-model backbone.

Calculate the change in accuracy on each task. Read inter-agent agreement alongside accuracy against the human reference. Two agents can agree on an incorrect label.

Zhao, C., Tan, Z., Wong, C.-W., Zhao, X., Chen, T., & Liu, H. (2025). SCALE: Towards Collaborative Content Analysis in Social Science with Large Language Model Agents and Human Intervention. ACL, vol. 1, 8473–8503. https://doi.org/10.18653/v1/2025.acl-long.416

## Prediction and quantum computing

**Optional calculation, §5 and slide 20.** Compare conventional similarity rules and photonic kernels on the study’s constructed binary tasks. The authors also compare optical settings with and without quantum interference.

Read held-out accuracy from Figure 4. Calculate acquisition workload and the reported fidelity gap. At 100 examples, 4,950 distinct pairs × 5 seconds is about 6.88 hours per setting, before overhead. The exercise uses published inputs.

Yin, Z., Agresti, I., de Felice, G., Brown, D., Toumi, A., Pentangelo, C., Piacentini, S., Crespi, A., Ceccarelli, F., Osellame, R., Coecke, B., & Walther, P. (2025). Experimental quantum-enhanced kernel-based machine learning on a photonic processor. Nature Photonics, 19, 1020–1027. https://doi.org/10.1038/s41566-025-01682-5

## Explanation through topic models

**Reading and project-design exercise, §5 and slide 19.** Compare conventional topic models with LLM-generated and human-supervised topic descriptions.

Assess topic readability, generic labels and what readers learn. Record the human effort a team would need for a fair comparison.

Li, Z., Calvo-Bartolomé, L., Hoyle, A., Xu, P., Stephens, D., Dima, A., Fung, J. F., & Boyd-Graber, J. (2025). Large Language Models Struggle to Describe the Haystack without Human Help: A Social Science-Inspired Evaluation of Topic Models. ACL, vol. 1, 7583–7604. https://doi.org/10.18653/v1/2025.acl-long.375

## Prediction on tabular data

**Reading and project-design exercise, §5 and slide 19.** Compare pretrained TabPFN with conventional learners on common held-out tasks.

Use the measure appropriate to classification or regression and record new-task runtime. Account separately for upstream pretraining.

Hollmann, N., Müller, S., Purucker, L., Krishnakumar, A., Körfer, M., Hoo, S. B., Schirrmeister, R. T., & Hutter, F. (2025). Accurate predictions on small data with a tabular foundation model. Nature, 637, 319–326. https://doi.org/10.1038/s41586-024-08328-6

## Causal inference from text

**Reading and project-design exercise, §5 and slide 20.** Compare effect estimators under incomplete confounder information at inference, including the authors’ LLM-assisted doubly robust method.

Specify the effect being estimated and the assumptions. Compare effect-estimation error under controlled confounding and across relevant subgroups.

Ma, Y., Frauen, D., Schweisthal, J., & Feuerriegel, S. (2025). LLM-Driven Treatment Effect Estimation Under Inference Time Text Confounding. NeurIPS 38, Main Conference. https://doi.org/10.52202/085713-0351

## Optimization under constraints

**Specialist application reading, §5 and slide 20.** Study the hybrid quantum–classical portfolio pipeline and its portfolio reference cases.

Examine return and risk together. Propose a matched classical solver with the same objective, constraints, instance and time budget before claiming a computational advantage.

Morapakula, S. N., Deshpande, S., Yata, R., Ubale, R., Wad, U., & Ikeda, K. (2025 online / 2026 issue). End-to-End Portfolio Optimization with Hybrid Quantum Annealing. Advanced Quantum Technologies. https://doi.org/10.1002/qute.202500753

## Physical AI and robot policies

**Reading and field-trip connection, §5 and slide 20.** Compare a pretrained, task-fine-tuned vision–language–action policy with a task-only policy on matched robot tasks.

Read both partial task progress and full success. Connect to a task observed in Kunshan, and name what would have to be held fixed to test that policy there.

Black, K., Brown, N., Driess, D., Esmail, A., Equi, M. R., Finn, C., Fusai, N., Groom, L., Hausman, K., Ichter, B., Jakubczak, S., Jones, T., Ke, L., Levine, S., Li-Bell, A., Mothukuri, M., Nair, S., Pertsch, K., Shi, L. X., Smith, L., Tanner, J., Vuong, Q., Walling, A., Wang, H., & Zhilinsky, U. (2025). π₀: A Vision-Language-Action Flow Model for General Robot Control. Robotics: Science and Systems XXI. https://www.roboticsproceedings.org/rss21/p010.html

## Evaluation across models

**Benchmark-design reading, §5 and integrated course review.** Use TabArena’s common folds and eligible datasets across conventional and foundation model families.

Inspect predictive quality against inference time in Figure 5. Define the common tasks, hardware and budget before identifying a frontier.

Erickson, N., Purucker, L., Tschalzev, A., Holzmüller, D., Desai, P., Salinas, D., & Hutter, F. (2025). TabArena: A Living Benchmark for Machine Learning on Tabular Data. NeurIPS 38, Datasets and Benchmarks. https://doi.org/10.52202/085713-0519
