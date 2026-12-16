/**
 * Sarah — Papisa do Tarot
 * Inicialização de ícones Lucide, ano dinâmico, links semânticos de WhatsApp,
 * navegação ativa e revelação editorial progressiva.
 */

const WHATSAPP_NUMBER = '5586988827270';

const WHATSAPP_MESSAGES = {
  consulta:
    'Olá, Sarah! Vim pelo seu site e gostaria de agendar uma Consulta de Tarô Individual online. Pode me informar os horários disponíveis?',
  escola:
    'Olá, Sarah! Vim pelo seu site e tenho interesse nas Aulas e Formação de Tarô na Escola Conjunctio. Como funcionam as próximas turmas?',
  comunidade:
    'Olá, Sarah! Quero entrar no grupo oráculo no WhatsApp. Pode me passar o link?',
  geral:
    'Olá, Sarah! Vim pelo seu site e gostaria de conversar sobre seus atendimentos e projetos.'
};

function buildWhatsAppUrl(assunto = 'geral') {
  const mensagem = WHATSAPP_MESSAGES[assunto] || WHATSAPP_MESSAGES.geral;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Renderizar ícones Lucide unificados em todas as páginas
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // 2. Atualização programática do ano no rodapé
  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll('.js-current-year, #current-year').forEach((el) => {
    el.textContent = currentYear;
  });

  // 3. Sincronizar links semânticos de WhatsApp
  document.querySelectorAll('[data-whatsapp]').forEach((link) => {
    const topic = link.getAttribute('data-whatsapp') || 'geral';
    link.setAttribute('href', buildWhatsAppUrl(topic));
  });

  // 4. Transição sutil no cabeçalho ao rolar a página
  const header = document.getElementById('siteHeader');
  const toggleHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  toggleHeaderState();
  window.addEventListener('scroll', toggleHeaderState, { passive: true });

  // 5. Navegação ativa conforme seção visível + fechamento automático do menu mobile
  const navLinks = document.querySelectorAll('.editorial-nav .nav-link');
  const mainNavCollapse = document.getElementById('mainNav');
  const trackedSections = Array.from(document.querySelectorAll('section[id], footer[id]'));

  if ('IntersectionObserver' in window && trackedSections.length > 0 && navLinks.length > 0) {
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

  if (mainNavCollapse) {
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (mainNavCollapse.classList.contains('show') && window.bootstrap) {
          window.bootstrap.Collapse.getOrCreateInstance(mainNavCollapse).hide();
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mainNavCollapse.classList.contains('show') && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(mainNavCollapse).hide();
      }
    });
  }

  // 6. Microinteração de revelação editorial ao entrar na viewport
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