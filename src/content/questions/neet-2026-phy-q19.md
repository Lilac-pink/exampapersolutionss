---
subject: "Physics"
chapter: "Alternating Current"
year: 2026
question: "An ac circuit contains a resistance of $1\\text{ k}\\Omega$, a capacitor of $0.1\\ \\mu\\text{F}$ and an inductor of $1\\text{ mH}$ connected in series. The resonance frequency of the circuit is approximately:"
options: ["13.5 kHz","10.1 kHz","20.7 kHz","15.9 kHz"]
answer: 3
concept: "Series LCR resonance frequency is $f_r = \\frac{1}{2\\pi\\sqrt{LC}}$, independent of resistance R."
mistake: "Calculating angular frequency $\\omega_r = 1/\\sqrt{LC} = 10^5\\text{ rad/s}$ and forgetting to divide by $2\\pi$."
questionDiagram: "No"
solutionDiagram: "No"
---
1. Convert $L$ and $C$ into standard SI units:\n   - $L = 1\text{ mH} = 1 \times 10^{-3}\text{ H}$\n   - $C = 0.1\ \mu\text{F} = 0.1 \times 10^{-6}\text{ F} = 1 \times 10^{-7}\text{ F}$\n2. Multiply $L$ and $C$: $LC = 10^{-3} \times 10^{-7} = 10^{-10}\text{ s}^2$.\n3. Take the square root: $\sqrt{LC} = \sqrt{10^{-10}} = 10^{-5}\text{ s}$.\n4. Plug into the resonance frequency formula: $f_r = \frac{1}{2\pi\sqrt{LC}} = \frac{1}{2 \times 3.14 \times 10^{-5}} = \frac{10^5}{6.28}\text{ Hz}$.\n5. Divide: $\frac{100,000}{6.28} \approx 15,923\text{ Hz} \approx 15.9\text{ kHz}$. (The $1\text{ k}\Omega$ resistor is extra information and does not change $f_r$.)
