/**
 * Sarah — Papisa do Tarot
 * Interações editoriais, agendamento dinâmico via WhatsApp e navegação ativa.
 */

const WHATSAPP_NUMBER = '5586988827270';

const WHATSAPP_MESSAGES = {
  consulta:
    'Olá, Sarah! Vim pelo seu site e gostaria de agendar uma Consulta de Tarô Individual. Pode me informar os horários e modalidades (online ou presencial em Teresina)?',
  escola:
    'Olá, Sarah! Vim pelo seu site e tenho interesse nas Aulas e Formação de Tarô na Escola Conjunctio. Como funcionam as próximas turmas?',
  comunidade:
    'Olá, Sarah! Gostaria de receber informações e o link para participar da Comunidade Exclusiva no WhatsApp.',
  geral:
    'Olá, Sarah! Vim pelo seu site e gostaria de conversar sobre seus atendimentos e projetos.'
};

/**
 * Abre o WhatsApp oficial da Papisa do Tarot com mensagem pré-preenchida e codificada.
 * @param {string} assunto - 'consulta' | 'escola' | 'comunidade' | 'geral'
 */
function abrirWhatsApp(assunto = 'geral') {
  const mensagem = WHATSAPP_MESSAGES[assunto] || WHATSAPP_MESSAGES.geral;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// Expor no escopo global para chamadas inline nos botões editoriais
window.abrirWhatsApp = abrirWhatsApp;

document.addEventListener('DOMContentLoaded', () => {
  // 1. Atualização automática do ano no rodapé
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Transição sutil no cabeçalho ao rolar a página
  const header = document.getElementById('siteHeader');
  const toggleHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  toggleHeaderState();
  window.addEventListener('scroll', toggleHeaderState, { passive: true });

  // 3. Navegação ativa conforme seção visível + fechamento automático do menu mobile
  const navLinks = document.querySelectorAll('.editorial-nav .nav-link');
  const mainNavCollapse = document.getElementById('mainNav');
  const trackedSections = Array.from(document.querySelectorAll('section[id], footer[id]'));

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${activeId}`;
            link.classList.toggle('active', matches);
          });
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0
      }
    );

    trackedSections.forEach((section) => navObserver.observe(section));
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (mainNavCollapse && mainNavCollapse.classList.contains('show') && window.bootstrap) {
        const bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(mainNavCollapse);
        bsCollapse.hide();
      }
    });
  });

  // 4. Microinteração de revelação editorial ao entrar na viewport
  const revealTargets = document.querySelectorAll('[data-reveal]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !prefersReducedMotion && revealTargets.length > 0) {
    document.documentElement.classList.add('js-reveal-ready');

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }
});