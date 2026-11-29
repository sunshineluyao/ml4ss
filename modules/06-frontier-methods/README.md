# Compare a conventional method with a frontier method

[Open the Week 6 notebook in Colab](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb)

Begin with a familiar social science question. Can a reviewer detect environmental framing in energy advertising? Use the published training labels to fit a majority baseline. Compare it with vision-language systems on the same YouTube split. Then use a single-component ablation to isolate the value of retrieving a similar example. The resource count is labeled examples per query. Runtime and API cost remain unmeasured.

1. Review TP, FP, FN, precision, recall, and micro- versus macro-F1. The baseline fits the training counts for six frames. Its pooled F1 is about 56.9% even though it misses every observed Environment label.
2. Read Morio et al., Tables 2–4. Their retrieval-on/off test changes YouTube micro-F1 by 2.2 percentage points and Facebook by 11.4. The two platforms have different label schemes.
3. Plot the choice of method across three comparable F1 axes. Read the raw table. Change the frame or the example budget. On the default Green Innovation and pooled-F1 axes, Qwen zero and GPT-4.1 zero are both undominated. At the displayed precision, the two make different trade-offs.
4. Try the same method on the published SCALE agent-discussion ablation. The reading guide also includes topic models, effect estimation, quantum-assisted portfolios and physical robot policies. An optional photonics exercise calculates the measurement workload and distinguishes test accuracy from hardware fidelity. For your team, specify a conventional baseline as well as the precise component to test.
5. Transfer a result or a planned comparison to the poster and Appendix B. Record whether it is a reported research result, a classroom calculation, a team result, or proposed work.

Use the Week 5 walkthrough to fit the title-and-duration classifier: https://github.com/sunshineluyao/ml4ss/tree/main/modules/08-innovation  
Original publication and annotation release: https://papers.nips.cc/paper_files/paper/2025/file/7fe388e4c36b7d6a2aed2e4629804169-Paper-Datasets_and_Benchmarks_Track.pdf · https://huggingface.co/datasets/climate-nlp/multimodal-oil-gas-benchmark  
Project repository starter and a filled teaching sample: [Project starter](project-starter/)  
Canva and Figma poster routes: [Exhibition studio](../../collaborative-learning/exhibitions/)

### Run and interpret
Open the notebook and choose Runtime → Run all. NumPy, pandas and Matplotlib are the only analysis dependencies. Change `max_examples` or `focus`, then rerun from the input cell onward. The raw table, radar profile and frontier should agree. A Pareto result applies only to the options, measurements and constraints supplied. The original paper does not release per-ad predictions in the tables, so this exercise gives descriptive differences, without paired confidence intervals. See the notebook for directions for a team-held prediction file.

The [worked A0 poster](https://github.com/sunshineluyao/ml4ss/blob/week6-frontier-studio/collaborative-learning/exhibitions/A0_Worked_Example.pdf) and [reproducible figure](https://github.com/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/project-starter/reproduce_figure.py) show how to carry one result into the exhibition.

### Use the lesson in a final project

Open the [annotated student-example branch](https://github.com/sunshineluyao/ml4ss/blob/final-project-annotated-example/README.md). Its root README walks through a question, baseline, figure, data revision, roadmap, author contributions and disclosures. Start your own repository from the [blank starter](project-starter/README.md).

For the three-dimensional comparison, [download the self-contained HTML viewer](https://raw.githubusercontent.com/sunshineluyao/ml4ss/week6-frontier-studio/modules/06-frontier-methods/Week6_3D_Method_Comparison.html) and open the saved file in a browser. Rotate the plot, switch the frame or limit the example budget. The table supplies the raw scores and the accessible alternative. The notebook remains the executable source for the analysis.
