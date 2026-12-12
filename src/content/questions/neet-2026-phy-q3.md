---
subject: "Physics"
chapter: "Semiconductor Electronics"
year: 2026
question: "The current I in the circuit shown below is: (All diodes are ideal and identical, connected across a 10 V battery with four parallel branches: 4 Ω with forward diode, 3 Ω with reverse diode, 2 Ω with forward diode, 5 Ω with reverse diode)"
options: ["$\\frac{5}{3}\\text{ A}$","$\\frac{5}{9}\\text{ A}$","$\\frac{1}{3}\\text{ A}$","$\\frac{15}{2}\\text{ A}$"]
answer: 3
concept: "An ideal diode acts as a closed switch (zero resistance) when forward-biased (p-side to higher potential) and an open switch (infinite resistance) when reverse-biased."
mistake: "Including the reverse-biased $3\\ \\Omega$ and $5\\ \\Omega$ branches in the equivalent resistance calculation."
questionDiagram: "Yes"
solutionDiagram: "No"
diagramAlt: "Circuit with 10 V battery and four parallel branches containing diodes and resistors 4 Ω, 3 Ω, 2 Ω, and 5 Ω"
---
1. The positive terminal of the $10\text{ V}$ battery is connected to the left side of all four branches, and the negative terminal is connected to the right side.\n2. **Branch 1 ($4\ \Omega$):** The arrow of the diode points right (from + to −), so it is **forward-biased** and conducts current.\n3. **Branch 2 ($3\ \Omega$):** The arrow points left (against the battery), so it is **reverse-biased** and blocks current (acts as a broken wire).\n4. **Branch 3 ($2\ \Omega$):** The arrow points right, so it is **forward-biased** and conducts current.\n5. **Branch 4 ($5\ \Omega$):** The arrow points left, so it is **reverse-biased** and blocks current.\n6. Now only the $4\ \Omega$ and $2\ \Omega$ resistors are active in parallel across $10\text{ V}$.\n7. Current in $4\ \Omega$ branch: $I_1 = \frac{10}{4} = 2.5\text{ A}$. Current in $2\ \Omega$ branch: $I_2 = \frac{10}{2} = 5\text{ A}$.\n8. Total current $I = 2.5 + 5 = 7.5\text{ A} = \frac{15}{2}\text{ A}$.
