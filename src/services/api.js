const BASE = 'http://localhost:5000/api';

const token = () => localStorage.getItem('token');

const authH = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${token()}`
});

const erroMsg = data =>
  data?.message || data?.error || data?.erro || 'Erro na requisição';

const produtoFront = p => ({
  ...p,
  nome: p.nome ?? p.name,
  preco: p.preco ?? p.price,
  quantidade: p.quantidade ?? p.quantity,
  status: p.status === 'ACTIVE' ? 'Ativo' : p.status === 'INACTIVE' ? 'Inativo' : p.status,
  categoria: p.categoria ?? 'Geral',
  img: p.img ?? p.image ?? ''
});

const vendaFront = v => ({
  ...v,
  produtoId: v.produtoId ?? v.product_id,
  produto_id: v.produto_id ?? v.product_id,
  quantidade: v.quantidade ?? v.quantity ?? 1,
  precoUnitario: v.precoUnitario ?? v.preco_unitario ?? v.price ?? 0
});

async function req(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: authH(),
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(erroMsg(data));
  }

  return data;
}

/* AUTH */

export const login = (email, senha) =>
  fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email,
      password: senha
    })
  })
  .then(async r => {
    const d = await r.json().catch(() => ({}));

    if (!r.ok) {
      throw new Error(erroMsg(d) || 'Credenciais inválidas');
    }

    return {
      ...d,
      seller: d.seller ?? d.usuario
    };
  });

/* SELLERS */

export const createSeller = p =>
  fetch(`${BASE}/sellers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: p.nome?.trim(),
      cnpj: p.cnpj?.trim(),
      email: p.email?.trim(),
      phone: p.celular?.trim(),
      password: p.senha
    })
  })
  .then(async r => {
    const d = await r.json().catch(() => ({}));

    if (!r.ok) {
      throw new Error(erroMsg(d) || 'Erro ao cadastrar');
    }

    return {
      ...d,
      seller: d.seller ?? d.usuario
    };
  });

export const activateSeller = (celular, codigo) =>
  fetch(`${BASE}/sellers/activate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      phone: celular?.trim(),
      code: codigo?.trim()
    })
  })
  .then(async r => {
    const d = await r.json().catch(() => ({}));

    if (!r.ok) {
      throw new Error(erroMsg(d) || 'Código inválido');
    }

    return {
      ...d,
      seller: d.seller ?? d.usuario
    };
  });

/* PRODUCTS */

export const listProducts = async () => {
  const data = await req('GET', '/products');
  return (data.produtos ?? data.products ?? data).map(produtoFront);
};

export const getProduct = async id => {
  const data = await req('GET', `/products/${id}`);
  return produtoFront(data.produto ?? data.product ?? data);
};

export const createProduct = payload =>
  req('POST', '/products', {
    nome: payload.nome,
    preco: Number(payload.preco),
    quantidade: Number(payload.quantidade),
    status: payload.status,
    img: payload.img,
    categoria: payload.categoria ?? 'Geral'
  });

export const updateProduct = (id, payload) =>
  req('PUT', `/products/${id}`, {
    nome: payload.nome,
    preco: Number(payload.preco),
    quantidade: Number(payload.quantidade),
    status: payload.status,
    img: payload.img,
    categoria: payload.categoria ?? 'Geral'
  });

export const inactivateProduct = id =>
  req('PATCH', `/products/${id}/inactivate`);

/* SALES */

export const createSale = (produtoId, quantidade) =>
  req('POST', '/sales', {
    items: [
      {
        product_id: Number(produtoId),
        quantity: Number(quantidade)
      }
    ]
  });

export const listSales = async () => {
  const data = await req('GET', '/sales');

  const pedidos = data.pedidos ?? data.orders ?? data;

  if (!Array.isArray(pedidos)) return [];

  return pedidos.flatMap(pedido => {
    const itens = pedido.itens ?? pedido.items ?? [];

    return itens.map(item =>
      vendaFront({
        ...item,
        pedidoId: pedido.id,
        produtoId: item.product_id,
        produto_id: item.product_id,
        quantidade: item.quantidade ?? item.quantity ?? 1,
        precoUnitario: item.preco_unitario ?? item.precoUnitario ?? item.price ?? 0,
        preco_unitario: item.preco_unitario ?? item.precoUnitario ?? item.price ?? 0,
        totalPedido: pedido.total,
        criadoEm: item.created_at ?? pedido.created_at
      })
    );
  });
};