// Les captures restent hébergées chez Modrinth : on ne stocke que la fin de l'adresse.
export const cdn = (p: string) => (p.startsWith('http') ? p : 'https://cdn.modrinth.com/data/' + p)
