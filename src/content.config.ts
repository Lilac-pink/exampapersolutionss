import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const questions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/questions' }),
  schema: z.object({
    subject: z.enum(['Physics', 'Chemistry', 'Biology']),
    chapter: z.string(),
    year: z.number(),
    question: z.string(),
    options: z.array(z.string()).length(4),
    answer: z.number().min(0).max(3), // 0 = A, 1 = B, 2 = C, 3 = D
    concept: z.string(),
    mistake: z.string(),
    // optional diagrams: file names inside public/diagrams/
    questionDiagram: z.string().optional(),
    solutionDiagram: z.string().optional(),
    diagramAlt: z.string().optional(),
  }),
});

export const collections = { questions };
