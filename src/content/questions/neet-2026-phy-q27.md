---
subject: "Physics"
chapter: "Current Electricity"
year: 2026
question: "A uniform metallic wire having resistance 4 Ω is bent to form a square loop (ABCD) (see figure). A resistance of 2 Ω is connected between points B and D and a battery of 2 V is connected across points A and C as shown in the figure. Now the value of current (I) is:"
options: ["2 A","8 A","4.5 A","4 A"]
answer: 0
concept: "Balanced Wheatstone bridge: when $\\frac{R_{AB}}{R_{BC}} = \\frac{R_{AD}}{R_{DC}}$, no current flows through the diagonal resistor BD, so BD can be removed."
mistake: "Taking each side of the square as $4\\ \\Omega$ instead of dividing the total $4\\ \\Omega$ resistance by 4."
questionDiagram: "Yes"
solutionDiagram: "No"
diagramAlt: "Square wire loop ABCD with 2 Ω diagonal resistor between B and D, and 2 V battery connected across A and C"
---
1. The total resistance of the $4\ \Omega$ wire is divided equally among the 4 sides of the square, so each side ($AB, BC, CD, DA$) has resistance $\frac{4}{4} = 1\ \Omega$.\n2. Check the Wheatstone bridge balance condition between $A$ and $C$: $\frac{R_{AB}}{R_{BC}} = \frac{1\ \Omega}{1\ \Omega} = 1$, and $\frac{R_{AD}}{R_{DC}} = \frac{1\ \Omega}{1\ \Omega} = 1$.\n3. Since the ratios are equal, points $B$ and $D$ are at the **same electric potential**, so **zero current** flows through the diagonal $2\ \Omega$ resistor.\n4. Remove the $2\ \Omega$ branch. Now the top path ($AB + BC = 1 + 1 = 2\ \Omega$) and bottom path ($AD + DC = 1 + 1 = 2\ \Omega$) are in parallel.\n5. Equivalent resistance $R_{\text{eq}} = \frac{2 \times 2}{2 + 2} = 1\ \Omega$.\n6. Total current from the $2\text{ V}$ battery: $I = \frac{V}{R_{\text{eq}}} = \frac{2\text{ V}}{1\ \Omega} = 2\text{ A}$.
