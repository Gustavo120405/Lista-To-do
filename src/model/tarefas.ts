export enum Status {
  PENDENTE = 'PENDENTE',
  CONCLUIDA = 'CONCLUIDA',
}

export type Tarefa = {
  id: string;
  titulo: string;
  status: Status;
  criadaEm: string;
};

export type Filtro = 'todas' | 'pendentes' | 'concluidas';

export function criarTarefa(titulo: string): Tarefa {
  const tituloLimpo = titulo.trim();
  if (!tituloLimpo) {
    throw new Error('Título não pode ser vazio');
  }
  const id =
    Date.now().toString(36) +
    Math.random().toString(36).substring(2, 9);
  const criadaEm = new Date().toISOString();
  return {
    id,
    titulo: tituloLimpo,
    status: Status.PENDENTE,
    criadaEm,
  };
}

export function adicionarTarefa(titulo: string, lista: Tarefa[]): Tarefa[] {
  const nova = criarTarefa(titulo);
  return [...lista, nova];
}

export function alternarStatus(id: string, lista: Tarefa[]): Tarefa[] {
  return lista.map((t) => {
    if (t.id === id) {
      const novoStatus =
        t.status === Status.PENDENTE ? Status.CONCLUIDA : Status.PENDENTE;
      return { ...t, status: novoStatus };
    }
    return t;
  });
}

export function editarTitulo(
  id: string,
  novoTitulo: string,
  lista: Tarefa[]
): Tarefa[] {
  const tituloLimpo = novoTitulo.trim();
  if (!tituloLimpo) {
    throw new Error('Título não pode ser vazio');
  }

  return lista.map((t) => {
    if (t.id === id) {
      return { ...t, titulo: tituloLimpo };
    }
    return t;
  });
}

export function remover(id: string, lista: Tarefa[]): Tarefa[] {
  return lista.filter((t) => t.id !== id);
}

export function listar(lista: Tarefa[], filtro: Filtro): Tarefa[] {
  if (filtro === 'todas') {
    return [...lista];
  }
  if (filtro === 'pendentes') {
    return lista.filter((t) => t.status === Status.PENDENTE);
  }
  return lista.filter((t) => t.status === Status.CONCLUIDA);
}
