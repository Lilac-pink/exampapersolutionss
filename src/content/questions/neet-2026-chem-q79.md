---
subject: "Chemistry"
chapter: "Electrochemistry"
year: 2026
question: "Calculate emf of the half cell given below: $\\text{Pt}(s) \\mid \\text{H}_2(g, 2\\text{ atm}) \\mid \\text{HCl}(aq, 0.02\\text{ M})$, $E_{\\text{H}_2/\\text{H}^+}^\\circ = 0\\text{ V}$ (Given: $\\frac{2.303 RT}{F} = 0.059$, $\\log 2 = 0.3010$)"
options: ["$-0.109\\text{ V}$","$0.035\\text{ V}$","$-0.035\\text{ V}$","$0.109\\text{ V}$"]
answer: 0
concept: "Nernst equation for reduction $2\\text{H}^+(aq) + 2e^- \\to \\text{H}_2(g)$: $E = E^\\circ - \\frac{0.059}{n}\\log_{10}\\frac{P_{\\text{H}_2}}{[\\text{H}^+]^2}$ with $n = 2$."
mistake: "Forgetting to square $[\\text{H}^+] = 0.02$ in the denominator of $Q$ or getting the sign of $E$ backwards."
questionDiagram: "No"
solutionDiagram: "No"
---
1. Write the reduction half-reaction: $2\text{H}^+(aq, 0.02\text{ M}) + 2e^- \to \text{H}_2(g, 2\text{ atm})$, so $n = 2$ and $E^\circ = 0\text{ V}$.\n2. Compute the reaction quotient $Q = \frac{P_{\text{H}_2}}{[\text{H}^+]^2} = \frac{2}{(0.02)^2} = \frac{2}{4 \times 10^{-4}} = 5000$.\n3. Note that $\log_{10}(5000) = \log_{10}\left(\frac{10^4}{2}\right) = 4 - \log_{10} 2 = 4 - 0.3010 = 3.699$.\n4. Apply the Nernst equation:\n   $E = 0 - \frac{0.059}{2} \times 3.699 = -0.0295 \times 3.699 \approx -0.109\text{ V}$.
