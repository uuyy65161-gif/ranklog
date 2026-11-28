// Ícones de agentes e mapas.
// O template original usava a valorant-api.com (site da comunidade).
// Serve para desenvolver, mas na versão final o ideal é usar o conteúdo
// oficial da Riot (endpoint val-content-v1), que vem junto com a chave.

export type AgentContent = { name: string; icon: string }

export async function fetchAgentIcons(): Promise<Record<string, string>> {
  try {
    const res = await fetch(
      'https://valorant-api.com/v1/agents?isPlayableCharacter=true&language=pt-BR'
    )
    if (!res.ok) return {}
    const json = await res.json()
    const map: Record<string, string> = {}
    for (const a of json.data ?? []) {
      if (a.displayName && a.displayIcon) map[a.displayName] = a.displayIcon
    }
    return map
  } catch {
    // Sem internet ou API fora do ar: as telas mostram a inicial do agente.
    return {}
  }
}
