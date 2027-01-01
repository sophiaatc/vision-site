// Quando o sistema de agendamento estiver pronto, coloque o endereço dele aqui.
// Todos os botões "Marcar consulta" do site passam a abrir esse endereço.
// Vazio: os botões abrem o WhatsApp principal, (84) 99857-0604.
const AGENDAMENTO = '';

if (AGENDAMENTO) for (const a of document.querySelectorAll('[data-agendar]')) a.href = AGENDAMENTO;

const abrir = document.getElementById('abrir'), menu = document.getElementById('menu');
abrir.addEventListener('click', () => {
  const aberto = menu.classList.toggle('on');
  abrir.setAttribute('aria-expanded', aberto);
  abrir.textContent = aberto ? 'Fechar' : 'Menu';
});

// Mapas do Google. Se a página for aberta num lugar que bloqueia conteúdo de outros sites
// (como a prévia no Claude), o mapa sai e fica o cartão com o link para o Google Maps.
const mapas = document.querySelectorAll('[data-mapa]');
document.addEventListener('securitypolicyviolation', e => {
  if (e.blockedURI.includes('google.com')) for (const m of mapas) m.querySelector('iframe')?.remove();
});
for (const m of mapas) {
  const f = document.createElement('iframe');
  f.src = m.dataset.mapa; f.title = m.dataset.nome;
  f.referrerPolicy = 'no-referrer-when-downgrade'; f.allowFullscreen = true;
  m.append(f);
}
