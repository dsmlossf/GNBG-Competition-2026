GNBG-III Numerical Global Optimization Competition

GNBG-III is a property-aware benchmark suite comprising 24 continuous black-box optimization problems, used in the GECCO and IEEE WCCI/CEC 2026 competitions. It enables researchers to investigate how global optimization algorithms respond to conditioning, variable interactions, multimodality, asymmetry, ruggedness and deceptiveness.

The competition evaluates solution quality, convergence and reliability using 30 independent runs per problem and a budget of 500,000 objective evaluations per run.

Benchmark functions

F1–F6: Foundational tests
Smooth, analytic problems that assess basic search and convergence behavior.

F7–F10: Coupled interactions
Problems that examine optimizer performance when decision variables interact.

F11–F16: Multimodality and asymmetry
Problems involving multiple local optima and asymmetric landscape responses.

F17–F22: Hard static hybrids
Problems combining several structural difficulties to challenge exploration and exploitation.

F23–F24: Robustness and dynamic adaptation
Problems designed to examine robustness and adaptation under the conditions specified in the benchmark implementation.

The MATLAB and Python benchmark packages provide the function definitions, parameters and supporting data.

Reference

Please cite the following paper when using GNBG-III:

Salgotra, R., Deb, K., and Gandomi, A. H. (2026). GNBG-III: A Property-Aware Benchmark Suite for Diagnosing Continuous Black-Box Optimizers. Proceedings of the Genetic and Evolutionary Computation Conference Companion, pp. 1507–1510.

BibTeX

@inproceedings{salgotra2026gnbg,
  title={GNBG-III: A Property-Aware Benchmark Suite for Diagnosing Continuous Black-Box Optimizers},
  author={Salgotra, Rohit and Deb, Kalyanmoy and Gandomi, Amir H},
  booktitle={Proceedings of the Genetic and Evolutionary Computation Conference Companion},
  pages={1507--1510},
  year={2026}
}
