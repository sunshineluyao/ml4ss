# Week 6 reading guide and bibliography

[Open the full Colab](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb) · [Open the AdAEM mini-lab](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_adaem_demo.ipynb) · [Jump to the bibliography](#bibliography)

## Where does each paper enter the innovation cycle?

| Question to take to the paper | Paper | What students can check |
|---|---|---|
| What new social question becomes observable when researchers can analyze both words and images? | Morio et al. (2025) | In §§2–4, see how ad framing is labeled. In the [advertising lab](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-ads-start), reproduce the majority baseline and read the Qwen ablation from Table 3. |
| Can an LLM create more ways to express an underrepresented training label? | Yoo et al. (2021) | GPT3Mix generates text for augmentation. In [Case 2A](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-route-synthetic), audit supplied classroom examples for label changes and duplicates. |
| Can information spread through a network of agents? | Park et al. (2023) | Read how agents remember, plan and exchange information. [Case 2B](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-route-simulation) models six fictional riders with a simple forwarding rule whose consequences you can verify by hand. |
| Does an adaptive question reveal differences that a fixed question misses? | Yao et al. (2026) | Figure 1, Eq. 1, Algorithm 1 and Table 1. [Case 4](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-adaem) implements the distinguishability component and checks a reserved paraphrase using invented reason codes. |
| Does discussion among models improve agreement with human codes? | Zhao et al. (2025) | The [SCALE extension](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=wk6-13) compares published GPT-4o coding accuracies before and after discussion across seven tasks (Tables 4 and 2). |
| Can a new way of measuring similarity improve prediction? | Yin et al. (2025) | Compare constructed prediction tasks in Figure 4. The [photonics extension](https://colab.research.google.com/github/sunshineluyao/ml4ss/blob/week6-frontier-studio/modules/06-frontier-methods/week06_frontier_comparisons.ipynb#scrollTo=week6-photonic-design) computes measurement workload and distinguishes hardware fidelity from prediction accuracy. |
| Which topic descriptions help people understand a collection? | Li et al. (2025) | Compare conventional, LLM-generated and human-supervised topic descriptions. Account for human review time. |
| Does a pretrained model help on a small new table? | Hollmann et al. (2025) | Compare TabPFN with standard learners on common held-out tasks. Record task-level performance and runtime. |
| How does incomplete text about confounders affect an estimate? | Ma et al. (2025) | Identify the target treatment effect, what is observed at training and inference, and the role of the LLM-assisted learner. |
| How does a hybrid optimizer perform under a shared budget? | Morapakula et al. (2026) | Examine the actual portfolio comparisons and propose a classical alternative with the same objective and constraints. |
| Can a pretrained robot policy adapt to a local task? | Black et al. (2025) | Take one field-trip task. Identify the demonstrations, success criteria and trials needed to compare policies. |
| How should we compare predictive quality with inference time? | Erickson et al. (2025) | Read TabArena’s quality–time comparison in Figure 5. Fix the allowable data, hardware and time before comparing methods. |

For the two ideas underlying the AdAEM demonstration, read Schwartz (2012) on human values and Lin (1991) on divergence between distributions.

The campus comments, model-like scores, forwarding network and AdAEM classroom answers are course examples. Advertising, SCALE and photonics cells identify which values came from the publications.

## Bibliography

[Download all references as BibTeX](Week6_References.bib)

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
