---
subject: "Physics"
chapter: "Current Electricity"
year: 2026
question: "A room heater is rated 400 W, 220 V. If the supply voltage drops to 200 V, what will be the power consumed (approximately)?"
options: ["200 W","400 W","331 W","121 W"]
answer: 2
concept: "Resistance of the heater $R = \\frac{V_{\\text{rated}}^2}{P_{\\text{rated}}}$ remains constant, so $P_{\\text{actual}} = P_{\\text{rated}}\\left(\\frac{V_{\\text{actual}}}{V_{\\text{rated}}}\\right)^2$."
mistake: "Assuming $P \\propto V$ linearly ($400 \\times \\frac{200}{220} = 364\\text{ W}$) instead of $P \\propto V^2$."
questionDiagram: "No"
solutionDiagram: "No"
---
1. The heater's filament resistance $R$ stays constant regardless of the voltage applied.\n2. Since $P = \frac{V^2}{R}$, power is proportional to $V^2$: $\frac{P_2}{P_1} = \left(\frac{V_2}{V_1}\right)^2$.\n3. Substitute $P_1 = 400\text{ W}$, $V_1 = 220\text{ V}$, and $V_2 = 200\text{ V}$:\n   $P_2 = 400 \times \left(\frac{200}{220}\right)^2 = 400 \times \left(\frac{10}{11}\right)^2 = 400 \times \frac{100}{121} = \frac{40000}{121}\text{ W}$.\n4. Dividing $40000$ by $121$ gives $330.58\text{ W} \approx 331\text{ W}$.
