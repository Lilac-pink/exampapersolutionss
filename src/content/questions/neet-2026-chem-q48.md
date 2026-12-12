---
subject: "Chemistry"
chapter: "Thermodynamics"
year: 2026
question: "Consider the following reaction: $2A(g) + B(g) \\to 2D(g)$, $\\Delta U^\\ominus = -10\\text{ kJ mol}^{-1}$ and $\\Delta S^\\ominus = -44\\text{ J K}^{-1}$ at 298 K. Identify the correct option with $\\Delta G^\\ominus$ for the reaction and spontaneity of the reaction at 298 K. (Given: $R = 8.31\\text{ J mol}^{-1}\\text{ K}^{-1}$)"
options: ["$-1.635\\text{ kJ mol}^{-1}$, spontaneous","$-0.63568\\text{ kJ mol}^{-1}$, spontaneous","$+0.63568\\text{ kJ mol}^{-1}$, non-spontaneous","$+1.635\\text{ kJ mol}^{-1}$, non-spontaneous"]
answer: 2
concept: "First calculate $\\Delta H^\\ominus = \\Delta U^\\ominus + \\Delta n_g RT$, then $\\Delta G^\\ominus = \\Delta H^\\ominus - T\\Delta S^\\ominus$. If $\\Delta G^\\ominus > 0$, the reaction is non-spontaneous."
mistake: "Forgetting to convert $\\Delta U^\\ominus$ from $\\text{kJ}$ to $\\text{J}$ or getting $\\Delta n_g = +1$ instead of $-1$."
questionDiagram: "No"
solutionDiagram: "No"
---
1. Count the change in moles of gas: $\Delta n_g = (\text{moles of gaseous products}) - (\text{moles of gaseous reactants}) = 2 - (2 + 1) = -1\text{ mol}$.\n2. Convert $\Delta U^\ominus$ to Joules: $\Delta U^\ominus = -10\text{ kJ} = -10,000\text{ J}$.\n3. Find $\Delta H^\ominus = \Delta U^\ominus + \Delta n_g RT$:\n   $\Delta H^\ominus = -10,000 + (-1)(8.31)(298) = -10,000 - 2476.38 = -12,476.38\text{ J}$.\n4. Now compute $\Delta G^\ominus = \Delta H^\ominus - T\Delta S^\ominus$:\n   $\Delta G^\ominus = -12,476.38 - (298)(-44) = -12,476.38 + 13,112 = +635.62\text{ J mol}^{-1}$.\n5. Convert to $\text{kJ mol}^{-1}$: $\Delta G^\ominus = +0.6356\text{ kJ mol}^{-1}$ (closest to $+0.63568\text{ kJ mol}^{-1}$).\n6. Because $\Delta G^\ominus$ is **positive**, the reaction is **non-spontaneous**.
