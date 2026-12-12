---
subject: "Physics"
chapter: "Units and Measurements"
year: 2026
question: "Each side of a metallic cube of mass 5.580 kg is measured to be 0.90 m. Keeping the significant figures in view, the density of the material of the cube can be best expressed as X × 10³ kg m⁻³, where the value of X is:"
options: ["7.654","7.6","7.65","7.7"]
answer: 3
concept: "Density $\\rho = m / L^3$. In multiplication/division, the final result must retain the same number of significant figures as the least precise measurement (0.90 m has 2 significant figures)."
mistake: "Keeping 3 or 4 significant figures (7.65 or 7.654) instead of rounding to 2 significant figures."
questionDiagram: "No"
solutionDiagram: "No"
---
1. Mass $m = 5.580\text{ kg}$ has **4 significant figures**.\n2. Side length $L = 0.90\text{ m}$ has **2 significant figures** (the trailing zero after the decimal is significant, the leading zero is not).\n3. Calculate Volume: $V = L^3 = (0.90)^3 = 0.729\text{ m}^3$.\n4. Calculate Density: $\rho = \frac{5.580}{0.729} \approx 7.6543\text{ kg/m}^3$ (note: following the paper's stated scaling $X \times 10^3$, $X = 7.6543$).\n5. Because the least number of significant figures in the input data is **2** (from $0.90\text{ m}$), round $7.6543$ to **2 significant figures**, which gives **$7.7$**.
