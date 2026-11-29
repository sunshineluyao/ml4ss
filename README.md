# Does retrieving an example help identify environmental framing in energy advertising?

**Annotated STATS 201 final-project example · Machine Learning for Social Science · Duke Kunshan University · Instructor: Prof. Luyao (Sunshine) Zhang.**

This teaching example reconstructs a published comparison. Annotations in block quotes show what a team should replace with its own evidence. Open the [blank project starter](modules/06-frontier-methods/project-starter/README.md) for a clean copy.

> **Your title and author note.** State the question, team members, roles and course. For the paper, use “in submission to STATS 201, Machine Learning for Social Science, instructed by Prof. Luyao Zhang.” Link the same versions in your paper, poster and program entry.

## Research question and method choice

Can a model identify the communication frames human reviewers assign to previously unseen energy ads? One unit is an ad, and an ad can carry several labels. The measurement is the reviewers’ definition of a frame. The primary task is prediction. The frontier extension selects a similar example to include in the model’s prompt. The labels describe the ad’s message. An assessment of the company’s environmental performance would require independent evidence.

> **Match the cheat sheet.** Name who needs the answer, the unit, the empirical purpose, the data fields available when the decision is made, and one observation that could change your interpretation. Add your Appendix A diagram and a caption to your own repository.

## What changes, what stays fixed, and what we found

Morio and colleagues report results for Qwen2.5-VL-32B with one example, transcript use and the same entity rule. Compare embedding-based example selection off and on, within each platform. In a separate conventional baseline, the course notebook fits a majority-label rule to the published YouTube training counts.

| Published test split | Retrieval off, micro-F1 (%) | Retrieval on, micro-F1 (%) | Gain (percentage points) |
| --- | ---: | ---: | ---: |
| YouTube | 64.0 | 66.2 | +2.2 |
| Facebook | 59.1 | 70.5 | +11.4 |

Micro-F1 pools all label decisions. Each difference uses the platform’s own split. The platforms have different samples and label schemes. Individual ad predictions would be needed to estimate paired uncertainty. Time, monetary cost and the effect of the ads on viewers were outside this comparison.

> **Write your own finding.** Identify the exact figure, version, metric directions, baseline and changed component. Say whether each result was published, reproduced from aggregates, newly measured by your team, or proposed.

## Open the artifacts

| What a reviewer needs | Teaching example |
| --- | --- |
| Notebook with the baseline, ablation, radar and Pareto cases | [Week 6 Colab](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb) |
| Exact code version used to produce the figure | [Pinned course source](https://github.com/sunshineluyao/ml4ss/tree/6953cf0d6b33f5b3b381f3c0536198be87369698/modules/06-frontier-methods/project-starter) |
| Annotations and data card | [Morio et al.’s pinned Hugging Face release](https://huggingface.co/datasets/climate-nlp/multimodal-oil-gas-benchmark/tree/98c8b5266ae6247f71957f7b8b4ad7919cc7262e) |
| Editable figure script and poster | [Figure script](modules/06-frontier-methods/project-starter/reproduce_figure.py) · [worked A0 poster](collaborative-learning/exhibitions/A0_Worked_Example.pdf) |
| Poster design and previous example | [Canva and Figma guide](collaborative-learning/exhibitions/README.md) · [Tianji Sun’s historical STATS 201 repository](https://github.com/Rising-Stars-by-Sunshine/Tianji_Sun_Stats201_FinalProject) |

> **Team release.** Supply your own course-organization GitHub URL and commit/tag, the course-organization Hugging Face dataset card and revision, paper PDF, Appendix A diagram, Appendix B roadmap and print-ready A0 poster. Link the original data provider in addition to your team’s authorized release. Carry the acknowledgement, disclaimer and relevant statements into the poster. Replace sample links only when your own files open in a classmate’s account.

## Reproduce Figure 1

From the root of a local copy of this example branch, run the commands below. The script uses Matplotlib. It reads the displayed, published aggregates directly, so this figure can be checked without model weights, video files or an API key.

```sh
python -m pip install matplotlib
python modules/06-frontier-methods/project-starter/reproduce_figure.py
```

The script writes `retrieval_comparison.svg` and `retrieval_comparison.pdf` in the current directory. Check that the printed gains are 2.2 and 11.4 percentage points. Compare the labels and units against Table 3 of the paper. To reproduce the separate YouTube training-majority result, open the linked notebook and run sections 0–1. The expected pooled micro-F1 is 56.9%.

> **Independent check.** Ask another team to run one step. Record the artifact, data revision, command, expected and observed value, reviewer and date with their permission. For your project, pin the software versions you actually used. This teaching example makes no claim about a student peer sign-off.

## Future research roadmap (Appendix B)

| Direction | Next question and evidence to obtain |
| --- | --- |
| Data and measurement | Do two independent coders identify the same frame? Double-code a sample and adjudicate disagreements. |
| Explanation | Which frames frequently co-occur? Inspect stable groups of ads and read individual examples. |
| Prediction | Does the gain persist for an unseen advertiser? Hold out entire advertisers and compare the same methods on the same ads. |
| Causal inference | Would exposure to a different message change a viewer’s belief? Specify the intervention, outcome and defensible comparison before collecting responses. |
| Optimization | With a fixed reviewer-hour allowance, which ads should a reviewer screen? State the cost of a missed frame and test a review policy against a simple rule. |
| Frontier methods | Does the choice of retrieved example help across advertisers? Hold the model and budget fixed, vary retrieval, and collect paired outputs and latency. |

> **Own the next test.** In your team’s paper identify why the primary method is the best fit, what a successful extension would contribute, who could benefit, and which evidence would justify revising the choice. Give the chosen next test an owner and a date. Use peer comments from the UN-style roundtable to justify one change.

## Acknowledgements and author contributions

The empirical benchmark, expert annotation and model evaluations are the work of Morio, Rowlands, Stammbach, Manning and Henderson. The STATS 201 teaching example supplies the arithmetic, reproducible figure and classroom interpretation.

> **Replace with actual credits.** Acknowledge peers, hosts, data creators and design assistance where appropriate. State each team member’s contribution on page 1 and in this README. Use roles such as conceptualization, curation, software, validation, visualization and writing only where they apply. Confirm names and roles with the people credited. [CRediT contributor roles](https://credit.niso.org/contributor-roles/)

## Academic integrity, responsible AI, open science and disclaimer

**Teaching-example status.** This example accompanies a Duke Kunshan University course. The published test results belong to the cited authors. The proposed studies in the roadmap have not been run.

**Data and reuse.** The authors license their **annotations** under CC BY-NC 4.0. The underlying videos have separate rights. This example redisplays aggregate results and links to the data card. The MIT code license applies to the course repository’s code. Review reuse terms separately for your data, paper, icons, poster assets and logos.

**Verification and AI-use statement.** AI assistance was used to draft this example README. The figure arithmetic can be checked against Table 3. The notebook uses published results for the named models. Running this sample does not call those services.

> **Team statements.** Disclose the tools, dates, purposes, consequential outputs, and actual human verification or give a truthful no-use statement. State privacy, permitted access, reproducibility steps and limitations. Add the course-project disclaimer and your team’s integrity pledge after every author has verified it. The sample is not a pledge made on behalf of students.

**Course pledge template.** “I/We affirm that I/we produced and verified this work, credited all sources and contributions, and followed the course requirements for academic integrity, AI use, and data use.”

## Reference

Morio, G., Rowlands, H., Stammbach, D., Manning, C. D., & Henderson, P. (2025). A Multimodal Benchmark for Framing of Oil & Gas Advertising and Potential Greenwashing Detection. *Advances in Neural Information Processing Systems*, 38, Datasets and Benchmarks Track. Tables 2–4. https://doi.org/10.52202/085713-2956
