import { z } from 'zod'

export const studentSchema = z.object({
  firstName: z.string().trim().min(2, 'Deux caractères minimum.'),
  email: z.string().trim().pipe(z.email('Adresse e-mail invalide.')),
  age: z.number({ error: 'Saisissez un âge.' })
    .int('Utilisez un nombre entier.').min(18, '18 ans minimum pour cet atelier.')
})
