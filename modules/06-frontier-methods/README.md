# Week 6 · Where in the research cycle could a frontier method improve a social science study?

**Before you run the notebook**, pick one place to change a campus shuttle study. The team has six minutes to find rider reports that need action. A night rider writes “No ride after my shift.” Would you first change what the team asks, which data it collects or creates, the algorithm reading the comments, or the test used to judge that algorithm? What would count as a useful improvement?

![Frontier methods can change the question, the data, the ML algorithm, or the evaluation. Measure efficiency and differences in group errors, then use the evidence to revise the question.](Week6_Innovation_Cycle.png)

The diagram follows the classroom whiteboard. Each case below shows what changes, what stays fixed and which observation might make the team rethink its choice.

[Open the complete Colab](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb) · [Open the standalone AdAEM demo](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_adaem_demo.ipynb) · [Formal bibliography and reading guide](Week6_Frontier_Papers.md#bibliography)

[Open the four paper-based Ed Discussion activities](ed-discussion/README.md) to explore how a new technology can change a research question, survey data, an algorithm or the way a study is evaluated.

| Choose a route | Run the example |
|---|---|
| [1 · Social science question](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-route-question) | Turn a satisfaction question into a test of whose service problems a screen overlooks. |
| [2A · Synthetic data](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-route-synthetic) | Audit generated comments for a changed label and repeated wording. |
| [2B · Simulated data](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-route-simulation) | Follow a route-change notice through six riders under two forwarding rules. |
| [3 · ML algorithm](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-route-algorithm) | Compare a basic rule, an LLM score, a learned cutoff and a hybrid on the same comments. |
| [4 · Evaluation](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-adaem) | Use AdAEM’s idea to refine a question and test it again with fresh wording. |
| [Close the cycle · Purpose](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-route-purpose) | Count genuine problems found per review budget and compare day and night miss rates. |

### First time in Colab

Use **File → Save a copy in Drive** to keep your edits. Click **▶** to run one code cell or choose **Runtime → Run all**. The six-minute shuttle example uses invented data and model-like scores. Try eight minutes and see whose reports can now reach a reviewer. In the AdAEM demo, try zero and two rounds of question refinement and compare the result on reserved wording.

### Monday advertising lab and final project

[Start with the five-ad practice exercise](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-ads-start) · [Answer the Monday retrieval question](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-04) · [Change the budget and priority theme](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-07) · [Write your Appendix B entry](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-15)

### Read the advertising results after the poll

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
Open the notebook and choose Runtime → Run all. The full notebook uses NumPy, pandas and Matplotlib. The AdAEM mini-lab uses pandas and the Python standard library. Change `max_examples` or `focus`, then rerun from the input cell onward. The raw table, radar profile and frontier should agree. A Pareto result applies only to the options, measurements and constraints supplied. The original paper does not release per-ad predictions in the tables, so this exercise gives descriptive differences, without paired confidence intervals. See the notebook for directions for a team-held prediction file.

The [worked A0 poster](https://github.com/sunshineluyao/ml4ss/blob/week6-frontier-studio/collaborative-learning/exhibitions/A0_Worked_Example.pdf) and [reproducible figure](https://github.com/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/project-starter/reproduce_figure.py) show how to carry one result into the exhibition.

### Use the lesson in a final project

Open the [universal README on the student branch](https://github.com/sunshineluyao/ml4ss/blob/final-project-annotated-example/README.md). Start with the title, credit the actual help and author contributions, and embed your poster. The [course acknowledgement and honor pledge](project-starter/Acknowledgement_and_Honor_Pledge.md) give wording to adapt. The [worked benchmark](project-starter/Worked_Example.md) shows how to document a result.

For the three-dimensional comparison, [download the self-contained HTML viewer](https://raw.githubusercontent.com/sunshineluyao/ml4ss/week6-frontier-studio/modules/06-frontier-methods/Week6_3D_Method_Comparison.html) and open the saved file in a browser. Rotate the plot, switch the frame or limit the example budget. The table supplies the raw scores and the accessible alternative. The notebook remains the executable source for the analysis.

## Bibliography

[Download all 14 citations as BibTeX](Week6_References.bib) or open the [annotated reading guide](Week6_Frontier_Papers.md).

<details>
<summary>Show the full reference list</summary>

1. Black, K., Brown, N., Driess, D., Esmail, A., Equi, M. R., Finn, C., Fusai, N., Groom, L., Hausman, K., Ichter, B., Jakubczak, S., Jones, T., Ke, L., Levine, S., Li-Bell, A., Mothukuri, M., Nair, S., Pertsch, K., Shi, L. X., Smith, L., Tanner, J., Vuong, Q., Walling, A., Wang, H., & Zhilinsky, U. (2025). π₀: A vision-language-action flow model for general robot control. *Proceedings of Robotics: Science and Systems XXI*. <https://doi.org/10.15607/RSS.2025.XXI.010>

2. Erickson, N., Purucker, L., Tschalzev, A., Holzmüller, D., Desai, P., Salinas, D., & Hutter, F. (2025). TabArena: A living benchmark for machine learning on tabular data. *Advances in Neural Information Processing Systems, 38*, Datasets and Benchmarks Track. <https://doi.org/10.52202/085713-0519>

3. Hollmann, N., Müller, S., Purucker, L., Krishnakumar, A., Körfer, M., Hoo, S. B., Schirrmeister, R. T., & Hutter, F. (2025). Accurate predictions on small data with a tabular foundation model. *Nature, 637*, 319–326. <https://doi.org/10.1038/s41586-024-08328-6>

4. Li, Z., Calvo-Bartolomé, L., Hoyle, A., Xu, P., Stephens, D., Dima, A., Fung, J. F., & Boyd-Graber, J. (2025). Large language models struggle to describe the haystack without human help: A social science-inspired evaluation of topic models. *Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, 7583–7604. <https://doi.org/10.18653/v1/2025.acl-long.375>

5. Lin, J. (1991). Divergence measures based on the Shannon entropy. *IEEE Transactions on Information Theory, 37*(1), 145–151. <https://doi.org/10.1109/18.61115>

6. Ma, Y., Frauen, D., Schweisthal, J., & Feuerriegel, S. (2025). LLM-driven treatment effect estimation under inference time text confounding. *Advances in Neural Information Processing Systems, 38*, Main Conference Track. <https://doi.org/10.52202/085713-0351>

7. Morapakula, S. N., Deshpande, S., Yata, R., Ubale, R., Wad, U., & Ikeda, K. (2026). End-to-end portfolio optimization with hybrid quantum annealing. *Advanced Quantum Technologies, 9*(4), Article e00753. <https://doi.org/10.1002/qute.202500753>

8. Morio, G., Rowlands, H., Stammbach, D., Manning, C. D., & Henderson, P. (2025). A multimodal benchmark for framing of oil & gas advertising and potential greenwashing detection. *Advances in Neural Information Processing Systems, 38*, Datasets and Benchmarks Track. <https://doi.org/10.52202/085713-2956>

9. Park, J. S., O’Brien, J. C., Cai, C. J., Morris, M. R., Liang, P., & Bernstein, M. S. (2023). Generative agents: Interactive simulacra of human behavior. *Proceedings of the 36th Annual ACM Symposium on User Interface Software and Technology*, Article 2, 1–22. <https://doi.org/10.1145/3586183.3606763>

10. Schwartz, S. H. (2012). An overview of the Schwartz theory of basic values. *Online Readings in Psychology and Culture, 2*(1). <https://doi.org/10.9707/2307-0919.1116>

11. Yao, J., Duan, S., Yi, X., Xu, D., Zhang, P., Lu, T., Gu, N., Dou, Z., & Xie, X. (2026). AdAEM: An adaptively and automated extensible measurement of LLMs’ value difference. *Proceedings of the Fourteenth International Conference on Learning Representations (ICLR 2026)*. <https://proceedings.iclr.cc/paper_files/paper/2026/hash/4ae68faac832703b93c03887f28c6fbd-Abstract-Conference.html>

12. Yin, Z., Agresti, I., de Felice, G., Brown, D., Toumi, A., Pentangelo, C., Piacentini, S., Crespi, A., Ceccarelli, F., Osellame, R., Coecke, B., & Walther, P. (2025). Experimental quantum-enhanced kernel-based machine learning on a photonic processor. *Nature Photonics, 19*, 1020–1027. <https://doi.org/10.1038/s41566-025-01682-5>

13. Yoo, K. M., Park, D., Kang, J., Lee, S.-W., & Park, W. (2021). GPT3Mix: Leveraging large-scale language models for text augmentation. *Findings of the Association for Computational Linguistics: EMNLP 2021*, 2225–2239. <https://doi.org/10.18653/v1/2021.findings-emnlp.192>

14. Zhao, C., Tan, Z., Wong, C.-W., Zhao, X., Chen, T., & Liu, H. (2025). SCALE: Towards collaborative content analysis in social science with large language model agents and human intervention. *Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, 8473–8503. <https://doi.org/10.18653/v1/2025.acl-long.416>

</details>
