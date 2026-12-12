---
subject: "Physics"
chapter: "Semiconductor Electronics"
year: 2026
question: "In the circuit shown below, the voltage appearing across the diode D will be of the form: (AC sinusoidal source $v_i$ connected in series with diode D pointing left and resistor R; $V_D$ measured across D)"
options: ["Positive half-cycles only","Negative half-cycles only","Positive half-cycles clipped flat at small threshold and full negative half-cycles","Zero during positive half-cycle and negative half-cycle during negative half-cycle of input"]
answer: 3
concept: "An ideal diode acts as a short circuit ($V_D = 0$) when forward-biased and an open circuit ($V_D = v_i$, all source voltage drops across it) when reverse-biased."
mistake: "Confusing the voltage across the resistor $V_R$ with the voltage across the diode $V_D$; they are complementary ($v_i = V_D + V_R$)."
questionDiagram: "Yes"
solutionDiagram: "No"
diagramAlt: "Half-wave rectifier circuit with AC input vi, diode D pointing left, resistor R, and four output waveform options for VD"
---
1. Look at the arrow of diode $D$: it points **to the left** (p-side on the right, n-side on the left).\n2. **During the positive half-cycle of $v_i$:** The left terminal of the AC source is positive (+), which connects to the n-side of the diode. This makes the diode **reverse-biased** (open switch, zero current).\n3. Since current $I = 0$, the voltage drop across resistor $R$ is $IR = 0$. By Kirchhoff's loop rule, **the entire positive input voltage appears across the diode** ($V_D = +v_i$).\n4. **During the negative half-cycle of $v_i$:** The left terminal becomes negative (−), making the diode **forward-biased** (closed switch with zero resistance), so the voltage across the diode drops to **zero** ($V_D = 0$).\n5. Thus $V_D$ shows only the positive half-cycles (Graph 4).
