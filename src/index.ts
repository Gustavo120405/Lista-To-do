import {
  adicionarTarefa,
  alternarStatus,
  editarTitulo,
  remover,
  listar,
  type Tarefa,
  type Filtro,
  Status,
} from './model/tarefas.js';

let tarefas: Tarefa[] = [];
let filtroAtual: Filtro = 'todas';

const form = document.querySelector<HTMLFormElement>('#form-nova')!;
const input = document.querySelector<HTMLInputElement>('#input-titulo')!;
const listaEl = document.querySelector<HTMLUListElement>('#lista')!;
const filtrosEl = document.querySelector<HTMLDivElement>('#filtros')!;
const contadorEl = document.querySelector<HTMLSpanElement>('#contador')!;

function render() {
  const visiveis = listar(tarefas, filtroAtual);

  const pendentes = tarefas.filter((t) => t.status === Status.PENDENTE).length;
  contadorEl.textContent = `${pendentes} pendentes de ${tarefas.length}`;

  listaEl.innerHTML = '';
  for (const t of visiveis) {
    const li = document.createElement('li');
    li.dataset.id = t.id;
    li.style.display = 'grid';
    li.style.gridTemplateColumns = 'auto 1fr auto auto';
    li.style.alignItems = 'center';
    li.style.gap = '8px';
    li.style.padding = '8px';
    li.style.border = '1px solid #ddd';
    li.style.borderRadius = '8px';

    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = t.status === Status.CONCLUIDA;
    chk.setAttribute('data-acao', 'alternar');

    const titulo = document.createElement('span');
    titulo.textContent = t.titulo;
    if (t.status === Status.CONCLUIDA) {
      titulo.style.textDecoration = 'line-through';
      titulo.style.opacity = '0.7';
    }

    const btnEditar = document.createElement('button');
    btnEditar.textContent = 'Editar';
    btnEditar.setAttribute('data-acao', 'editar');

    const btnRemover = document.createElement('button');
    btnRemover.textContent = 'Remover';
    btnRemover.setAttribute('data-acao', 'remover');

    li.append(chk, titulo, btnEditar, btnRemover);
    listaEl.appendChild(li);
  }
}

form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const titulo = input.value;
  try {
    tarefas = adicionarTarefa(titulo, tarefas);
    input.value = '';
    render();
  } catch (e) {
    alert((e as Error).message);
  }
});

filtrosEl.addEventListener('click', (ev) => {
  const alvo = ev.target as HTMLElement;
  const novoFiltro = alvo.getAttribute('data-filtro') as Filtro | null;
  if (!novoFiltro) return;
  filtroAtual = novoFiltro;
  render();
});

listaEl.addEventListener('click', (ev) => {
  const alvo = ev.target as HTMLElement;
  const acao = alvo.getAttribute('data-acao');
  if (!acao) return;
  const li = (alvo.closest('li') as HTMLLIElement | null);
  if (!li) return;
  const id = li.dataset.id!;
  if (!id) return;
  if (acao === 'remover') {
    tarefas = remover(id, tarefas);
    render();
    return;
  }
  
  if (acao === 'editar') {
    const atual = tarefas.find((t) => t.id === id)!;
    const novo = prompt('Novo título:', atual.titulo);
    if (novo === null) return;
    try {
      tarefas = editarTitulo(id, novo, tarefas);
      render();
    } catch (e) {
      alert((e as Error).message);
    }
    return;
  }
});

listaEl.addEventListener('change', (ev) => {
  const alvo = ev.target as HTMLElement;
  if (!(alvo instanceof HTMLInputElement)) return;
  if (alvo.getAttribute('data-acao') !== 'alternar') return;
  const li = (alvo.closest('li') as HTMLLIElement | null);
  if (!li) return;
  const id = li.dataset.id!;
  tarefas = alternarStatus(id, tarefas);
  render();
});