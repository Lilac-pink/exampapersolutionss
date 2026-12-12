---
subject: "Physics"
chapter: "Moving Charges and Magnetism"
year: 2026
question: "The figure given below shows a long straight solid wire of circular cross-section of radius 'a' carrying steady current I. The current I is uniformly distributed across its cross-section. The plot which correctly represents the variation of magnetic field (B) with distance (r) from the axis of the conductor in the region is:"
options: ["Graph 1: B increases linearly from 0 to a, peaks at r = a, then decreases hyperbolically (1/r) for r > a","Graph 2: B is zero for r < a, jumps at r = a, then decreases as 1/r","Graph 3: B is constant for r < a, then decreases as 1/r","Graph 4: B curves upward parabolically for r < a, then decreases as 1/r"]
answer: 0
concept: "By Ampere's Circuital Law, inside a solid wire ($r \\le a$), $B = \\frac{\\mu_0 I r}{2\\pi a^2} \\propto r$ (straight line); outside ($r \\ge a$), $B = \\frac{\\mu_0 I}{2\\pi r} \\propto \\frac{1}{r}$."
mistake: "Picking Graph 2 (which is for a hollow cylindrical pipe where $B = 0$ inside)."
questionDiagram: "Yes"
solutionDiagram: "No"
diagramAlt: "Solid cylindrical wire of radius a carrying current I and four B vs r plots"
---
1. **Inside the solid wire ($r < a$):** Only the current enclosed inside radius $r$ contributes to the magnetic field. Since current is spread uniformly, enclosed current is proportional to area ($\pi r^2$), giving $B = \frac{\mu_0 I r}{2\pi a^2}$. Because $B \propto r$, the graph starts at $0$ and rises as a **straight slanted line** up to the surface $r = a$.\n2. **At the surface ($r = a$):** Magnetic field reaches its maximum value $B_{\max} = \frac{\mu_0 I}{2\pi a}$.\n3. **Outside the wire ($r > a$):** All current $I$ is enclosed, so $B = \frac{\mu_0 I}{2\pi r}$. Since $B \propto \frac{1}{r}$, the graph curves smoothly downward toward zero.\n4. Only **Graph 1** shows a straight line from $0$ to $a$ followed by a smooth $1/r$ curve.
