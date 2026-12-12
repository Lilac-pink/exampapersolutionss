---
subject: "Physics"
chapter: "Rotational Motion"
year: 2026
question: "A thin wire of length 'L' and linear mass density 'm' is bent into a circular ring (in x-y plane) with centre 'C' as shown in figure. The moment of inertia of the ring about an axis yy' will be:"
options: ["$\\frac{3 mL^3}{8\\pi}$","$\\frac{3 mL^3}{8\\pi^2}$","$\\frac{3 mL^2}{8\\pi}$","$\\frac{3 mL^2}{8\\pi^2}$"]
answer: 1
concept: "For a ring in the x-y plane, $I_{\\text{diameter}} = \\frac{1}{2}MR^2$. By Parallel Axis Theorem, $I_{\\text{tangent in plane}} = \\frac{1}{2}MR^2 + MR^2 = \\frac{3}{2}MR^2$."
mistake: "Using $I = MR^2$ (axis perpendicular to plane) instead of $\\frac{1}{2}MR^2$ (axis in the plane), which would give $\\frac{mL^3}{2\\pi^2}$."
questionDiagram: "Yes"
solutionDiagram: "No"
diagramAlt: "Circular ring in x-y plane with centre C and tangent axis yy' in the same plane"
---
1. Total mass of the wire is $M = (\text{linear mass density}) \times (\text{length}) = mL$.\n2. When bent into a circle of radius $R$, the circumference equals $L$: $2\pi R = L \implies R = \frac{L}{2\pi}$.\n3. Look at the figure: axis $yy'$ lies **in the x-y plane** and is **tangent** to the edge of the ring.\n4. Moment of inertia of a ring about a diameter in its plane is $I_{\text{dia}} = \frac{1}{2}MR^2$.\n5. Using the Parallel Axis Theorem to shift the axis by distance $R$ to the tangent $yy'$:\n   $I_{yy'} = I_{\text{dia}} + MR^2 = \frac{1}{2}MR^2 + MR^2 = \frac{3}{2}MR^2$.\n6. Substitute $M = mL$ and $R = \frac{L}{2\pi}$:\n   $I_{yy'} = \frac{3}{2}(mL)\left(\frac{L}{2\pi}\right)^2 = \frac{3 mL^3}{8\pi^2}$.
