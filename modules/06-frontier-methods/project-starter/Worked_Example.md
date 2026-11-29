# Worked walkthrough for the class demonstration

**Question.** Does selecting a similar training example help a vision-language model recognize frames in energy advertising? One unit is one ad; reference labels describe the message a human coder saw.

**Evidence.** Morio et al. (NeurIPS 2025), Table 3, compares Qwen2.5-VL 32B with retrieval off and on, holding the transcript and same-entity rule fixed. On YouTube the micro-F1 scores were 64.0 and 66.2. On Facebook they were 59.1 and 70.5. Gain = on minus off, in percentage points.

**Show it in class.** Open https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb, choose Run all, and locate the ablation table in section 2. Read off +2.2 and +11.4. Replace the poster’s figure placeholder with your own attributed figure and write a one-sentence caption. The tested retrieval comparison used published scores. A separate, proposed study would measure annotation time and repeat the analysis with a company-held-out split.

**Example caption.** Retrieving a similar example increased micro-F1 by 2.2 points on the YouTube benchmark and 11.4 on the Facebook benchmark. Source: Morio et al., Table 3. Differences between platforms are descriptive because their coding schemes differ. https://papers.nips.cc/paper_files/paper/2025/file/7fe388e4c36b7d6a2aed2e4629804169-Paper-Datasets_and_Benchmarks_Track.pdf

**For a team project.** Put the precise condition, claim, figure and limitation in the paper, README and poster. Supply the course-organization repository commit and dataset revision. Complete the actual course disclosure and credit sections in the starter.

**Prior STATS 201 example.** Tianji Sun’s repository illustrates links from the README to processing notebooks, a Canva poster and a course disclaimer. Its historical class instructions and authorship are specific to that project. https://github.com/Rising-Stars-by-Sunshine/Tianji_Sun_Stats201_FinalProject

## Reproduce the poster figure

Download https://github.com/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/project-starter/reproduce_figure.py using **Download raw file**. From the folder containing the script, run:

```sh
python -m pip install matplotlib
python reproduce_figure.py
```

Check that the two printed gains are 2.2 and 11.4 percentage points. The script also produces `retrieval_comparison.svg` for poster editing and a vector PDF for print. The dots are published test scores. The differences and figure are the teaching adaptation. Open the [completed A0 teaching poster](https://github.com/sunshineluyao/ml4ss/blob/week6-frontier-studio/collaborative-learning/exhibitions/A0_Worked_Example.pdf) to see where the result, credit, limitation and proposed study go.
