export interface Repository { id: number; name: string; description: string | null; html_url: string; language: string | null }
export async function fetchRepositories(signal?: AbortSignal): Promise<Repository[]> {
  const response = await fetch('https://api.github.com/users/Alexcax/repos?sort=updated&per_page=12', { signal })
  if (!response.ok) throw new Error('Não foi possível carregar os repositórios.')
  const data: unknown = await response.json()
  if (!Array.isArray(data)) throw new Error('Resposta inválida da API.')
  return data.filter((r): r is Repository => r && typeof r === 'object' && (r.description === null || typeof r.description === 'string') && (r.language === null || typeof r.language === 'string') && typeof r.id === 'number' && typeof r.name === 'string' && typeof r.html_url === 'string' && r.html_url.startsWith('https://github.com/Alexcax/'))
}

export async function fetchProfile(signal?: AbortSignal): Promise<{ login: string; avatar_url: string }> {
 const response = await fetch('https://api.github.com/users/Alexcax', { signal })
 if (!response.ok) throw new Error('Perfil indisponível')
 const data = await response.json()
 if (data.login?.toLowerCase() !== 'alexcax' || typeof data.avatar_url !== 'string' || !data.avatar_url.startsWith('https://avatars.githubusercontent.com/')) throw new Error('Perfil inválido')
 return { login: data.login, avatar_url: data.avatar_url }
}
