# Compare a conventional method with a frontier method

[Open the Week 6 notebook in Colab](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb)

### First time in Colab

Start with one ad, one human tag and the model’s guess. The five-ad practice table lets you count hits, false alarms and misses before you see an F1 score. Leave the code as it is on your first run. A standard CPU is enough.

- [Start at the opening poll](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-00).
- [Work through the Monday Ed question](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-04). Both Qwen settings receive one labeled example. The switch controls how that example is selected.
- [Change your two choices](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-07). Try Environment after Green Innovation, then rerun the table and charts.
- [Build your Appendix B entry](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-15). Use one weak step from Appendix A, the worked proposal and the six prompts. The agent-discussion and photonics exercises are optional.

### Read the results after the poll

On 193 held-out YouTube ads, a simple majority rule learned from training labels scores **56.9 micro-F1, 24.0 macro-F1 and 0.0 worst-label F1**. A one-example Qwen2.5-VL 32B vision–language model using video, transcript and similar-example retrieval scores **66.2, 61.1 and 45.8**, respectively. Higher is better. The one-example model uses one labeled example per query. Runtime and API cost are unmeasured.

**Isolate retrieval.** Keep the model and one-example budget fixed and change only the example-selection rule. Within-platform micro-F1 moves **64.0 → 66.2 on YouTube (+2.2 percentage points)** and **59.1 → 70.5 on Facebook (+11.4)**. The first comparison evaluates two complete systems. The second tests a component within one system. The notebook computes the majority baseline and reconstructs the published model results on CPU.

1. Review TP, FP, FN, precision, recall, and micro- versus macro-F1. The baseline fits the training counts for six frames. Its pooled F1 is about 56.9% even though it misses every observed Environment label.
2. Read Morio et al., Tables 2–4. Their retrieval-on/off test changes YouTube micro-F1 by 2.2 percentage points and Facebook by 11.4. The two platforms have different label schemes.
3. Plot the choice of method across three comparable F1 axes. Read the raw table. Change the frame or the example budget. On the default Green Innovation and pooled-F1 axes, Qwen zero and GPT-4.1 zero are both undominated. At the displayed precision, the two make different trade-offs.
4. Try the same comparison design on the published SCALE agent-discussion ablation. The reading guide also includes topic models, effect estimation, quantum-assisted portfolios and physical robot policies. An optional photonics exercise calculates the measurement workload and distinguishes test accuracy from hardware fidelity. For your team, specify a conventional baseline as well as the precise component to test.
5. Transfer a result or a planned comparison to the poster and Appendix B. Record whether it is a reported research result, a classroom calculation, a team result, or proposed work.

Use the Week 5 walkthrough to fit the title-and-duration classifier: https://github.com/sunshineluyao/ml4ss/tree/main/modules/08-innovation  
Original publication and annotation release: https://papers.nips.cc/paper_files/paper/2025/file/7fe388e4c36b7d6a2aed2e4629804169-Paper-Datasets_and_Benchmarks_Track.pdf · https://huggingface.co/datasets/climate-nlp/multimodal-oil-gas-benchmark  
[Universal project README](project-starter/README.md) · [Course acknowledgement, author contributions and honor pledge](project-starter/Acknowledgement_and_Honor_Pledge.md) · [Worked benchmark example](project-starter/Worked_Example.md)  
Canva and Figma poster routes: [Exhibition studio](../../collaborative-learning/exhibitions/)

[Week 6 paper guide](Week6_Frontier_Papers.md) gives the full reading list, the comparison in each paper, and the notebook section to open.

### Run and interpret
Open the notebook and choose Runtime → Run all. NumPy, pandas and Matplotlib are the only analysis dependencies. Change `max_examples` or `focus`, then rerun from the input cell onward. The raw table, radar profile and frontier should agree. A Pareto result applies only to the options, measurements and constraints supplied. The original paper does not release per-ad predictions in the tables, so this exercise gives descriptive differences, without paired confidence intervals. See the notebook for directions for a team-held prediction file.

The [worked A0 poster](https://github.com/sunshineluyao/ml4ss/blob/week6-frontier-studio/collaborative-learning/exhibitions/A0_Worked_Example.pdf) and [reproducible figure](https://github.com/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/project-starter/reproduce_figure.py) show how to carry one result into the exhibition.

### Use the lesson in a final project

Open the [universal README on the student branch](https://github.com/sunshineluyao/ml4ss/blob/final-project-annotated-example/README.md). Start with the title, credit the actual help and author contributions, and embed your poster. The [course acknowledgement and honor pledge](project-starter/Acknowledgement_and_Honor_Pledge.md) give wording to adapt. The [worked benchmark](project-starter/Worked_Example.md) shows how to document a result.

For the three-dimensional comparison, [download the self-contained HTML viewer](https://raw.githubusercontent.com/sunshineluyao/ml4ss/week6-frontier-studio/modules/06-frontier-methods/Week6_3D_Method_Comparison.html) and open the saved file in a browser. Rotate the plot, switch the frame or limit the example budget. The table supplies the raw scores and the accessible alternative. The notebook remains the executable source for the analysis.
