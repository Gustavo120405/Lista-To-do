export var Status;
(function (Status) {
    Status["PENDENTE"] = "PENDENTE";
    Status["CONCLUIDA"] = "CONCLUIDA";
})(Status || (Status = {}));
export function criarTarefa(titulo) {
    const tituloLimpo = titulo.trim();
    if (!tituloLimpo) {
        throw new Error('Título não pode ser vazio');
    }
    const id = Date.now().toString(36) +
        Math.random().toString(36).substring(2, 9);
    const criadaEm = new Date().toISOString();
    return {
        id,
        titulo: tituloLimpo,
        status: Status.PENDENTE,
        criadaEm,
    };
}
export function adicionarTarefa(titulo, lista) {
    const nova = criarTarefa(titulo);
    return [...lista, nova];
}
export function alternarStatus(id, lista) {
    return lista.map((t) => {
        if (t.id === id) {
            const novoStatus = t.status === Status.PENDENTE ? Status.CONCLUIDA : Status.PENDENTE;
            return { ...t, status: novoStatus };
        }
        return t;
    });
}
export function editarTitulo(id, novoTitulo, lista) {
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
export function remover(id, lista) {
    return lista.filter((t) => t.id !== id);
}
export function listar(lista, filtro) {
    if (filtro === 'todas') {
        return [...lista];
    }
    if (filtro === 'pendentes') {
        return lista.filter((t) => t.status === Status.PENDENTE);
    }
    return lista.filter((t) => t.status === Status.CONCLUIDA);
}
