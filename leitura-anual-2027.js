'use strict';

/**
 * Inicializa os icones vetoriais da biblioteca Lucide.
 */
function initIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/**
 * Aplica mascara brasileira de WhatsApp: (00) 00000-0000 ou (00) 0000-0000.
 */
function formatWhatsAppMask(rawValue) {
  const digits = rawValue.replace(/\D/g, '').slice(0, 11);

  if (!digits.length) {
    return '';
  }

  if (digits.length <= 2) {
    return '(' + digits;
  }

  if (digits.length <= 6) {
    return '(' + digits.slice(0, 2) + ') ' + digits.slice(2);
  }

  if (digits.length <= 10) {
    return (
      '(' +
      digits.slice(0, 2) +
      ') ' +
      digits.slice(2, 6) +
      '-' +
      digits.slice(6)
    );
  }

  return (
    '(' +
    digits.slice(0, 2) +
    ') ' +
    digits.slice(2, 7) +
    '-' +
    digits.slice(7, 11)
  );
}

/**
 * Sincroniza a classe visual `.is-selected` nos cards de radio.
 */
function syncChoiceCardVisuals(groupName) {
  const inputs = document.querySelectorAll('input[name="' + groupName + '"]');
  inputs.forEach((input) => {
    const card = input.closest('.choice-card');
    if (card) {
      card.classList.toggle('is-selected', input.checked);
    }
  });
}

/**
 * Controla a pre-selecao da modalidade ao clicar nos botoes dos cards comparativos.
 */
function initPlanPreselection(clearGroupErrorCallback) {
  const planButtons = document.querySelectorAll('.js-select-plan');
  const inscricaoSection = document.getElementById('inscricao');

  planButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const planId = button.getAttribute('data-plan-id');
      const targetRadio = document.querySelector(
        'input[name="modalidade"][data-plan-id="' + planId + '"]'
      );

      if (targetRadio) {
        targetRadio.checked = true;
        syncChoiceCardVisuals('modalidade');
        clearGroupErrorCallback('modalidade');
      }

      if (inscricaoSection) {
        const prefersReduced = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;

        inscricaoSection.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      }

      const nomeInput = document.getElementById('nome');
      if (nomeInput) {
        window.setTimeout(() => {
          nomeInput.focus({ preventScroll: true });
        }, 420);
      }
    });
  });
}

/**
 * Configura validacao acessivel em pt-BR, mascara de telefone e submissao do formulario.
 */
function initInscricaoForm() {
  const form = document.getElementById('leitura-2027-form');
  if (!form) {
    return;
  }

  const nomeInput = document.getElementById('nome');
  const dataInput = document.getElementById('dataNascimento');
  const emailInput = document.getElementById('email');
  const whatsappInput = document.getElementById('whatsapp');
  const submitButton = document.getElementById('btn-submit');
  const erroGeral = document.getElementById('erro-geral');
  const successState = document.getElementById('success-state');
  const successSummary = document.getElementById('success-summary');

  const modalidadeRadios = Array.from(
    form.querySelectorAll('input[name="modalidade"]')
  );
  const pagamentoRadios = Array.from(
    form.querySelectorAll('input[name="formaPagamento"]')
  );

  function setFieldError(input, errorElementId, message) {
    const errorElement = document.getElementById(errorElementId);
    if (errorElement) {
      errorElement.textContent = message;
    }
    if (input) {
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
  }

  function setRadioGroupError(groupName, errorElementId, message) {
    const errorElement = document.getElementById(errorElementId);
    if (errorElement) {
      errorElement.textContent = message;
    }
    const radios = form.querySelectorAll('input[name="' + groupName + '"]');
    radios.forEach((radio) => {
      const card = radio.closest('.choice-card');
      if (card) {
        card.classList.toggle('is-invalid', Boolean(message));
      }
    });
  }

  function clearGroupError(groupName) {
    if (groupName === 'modalidade') {
      setRadioGroupError('modalidade', 'erro-modalidade', '');
    } else if (groupName === 'formaPagamento') {
      setRadioGroupError('formaPagamento', 'erro-pagamento', '');
    }
  }

  function validateModalidade() {
    const selected = modalidadeRadios.find((radio) => radio.checked);
    if (!selected) {
      setRadioGroupError(
        'modalidade',
        'erro-modalidade',
        'Por favor, escolha uma das duas opções de Leitura Anual 2027.'
      );
      return false;
    }
    setRadioGroupError('modalidade', 'erro-modalidade', '');
    return true;
  }

  function validateNome() {
    const value = nomeInput.value.trim();
    if (!value) {
      setFieldError(nomeInput, 'erro-nome', 'Informe o seu nome completo.');
      return false;
    }
    if (value.length < 2) {
      setFieldError(
        nomeInput,
        'erro-nome',
        'Digite pelo menos 2 caracteres para o seu nome.'
      );
      return false;
    }
    setFieldError(nomeInput, 'erro-nome', '');
    return true;
  }

  function validateDataNascimento() {
    const value = dataInput.value;
    if (!value) {
      setFieldError(
        dataInput,
        'erro-dataNascimento',
        'Informe a sua data de nascimento para os cálculos da leitura.'
      );
      return false;
    }

    const parsedDate = new Date(value + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(parsedDate.getTime()) || parsedDate >= today) {
      setFieldError(
        dataInput,
        'erro-dataNascimento',
        'Verifique a data de nascimento informada.'
      );
      return false;
    }

    setFieldError(dataInput, 'erro-dataNascimento', '');
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!value) {
      setFieldError(
        emailInput,
        'erro-email',
        'Informe o seu e-mail para o envio dos materiais.'
      );
      return false;
    }

    if (!emailPattern.test(value)) {
      setFieldError(
        emailInput,
        'erro-email',
        'Digite um endereço de e-mail válido (exemplo: nome@dominio.com).'
      );
      return false;
    }

    setFieldError(emailInput, 'erro-email', '');
    return true;
  }

  function validateWhatsApp() {
    const digits = whatsappInput.value.replace(/\D/g, '');
    if (!digits) {
      setFieldError(
        whatsappInput,
        'erro-whatsapp',
        'Informe o seu número de WhatsApp com DDD.'
      );
      return false;
    }

    if (digits.length < 10 || digits.length > 11) {
      setFieldError(
        whatsappInput,
        'erro-whatsapp',
        'Informe um WhatsApp válido com DDD e 8 ou 9 dígitos.'
      );
      return false;
    }

    setFieldError(whatsappInput, 'erro-whatsapp', '');
    return true;
  }

  function validatePagamento() {
    const selected = pagamentoRadios.find((radio) => radio.checked);
    if (!selected) {
      setRadioGroupError(
        'formaPagamento',
        'erro-pagamento',
        'Selecione a melhor forma de pagamento para você.'
      );
      return false;
    }
    setRadioGroupError('formaPagamento', 'erro-pagamento', '');
    return true;
  }

  // Mascara em tempo real no campo WhatsApp
  whatsappInput.addEventListener('input', () => {
    whatsappInput.value = formatWhatsAppMask(whatsappInput.value);
    if (whatsappInput.getAttribute('aria-invalid') === 'true') {
      validateWhatsApp();
    }
  });

  // Validacao ao sair do campo (blur)
  nomeInput.addEventListener('blur', validateNome);
  dataInput.addEventListener('blur', validateDataNascimento);
  emailInput.addEventListener('blur', validateEmail);
  whatsappInput.addEventListener('blur', validateWhatsApp);

  nomeInput.addEventListener('input', () => {
    if (nomeInput.getAttribute('aria-invalid') === 'true') {
      validateNome();
    }
  });

  dataInput.addEventListener('change', () => {
    if (dataInput.getAttribute('aria-invalid') === 'true') {
      validateDataNascimento();
    }
  });

  emailInput.addEventListener('input', () => {
    if (emailInput.getAttribute('aria-invalid') === 'true') {
      validateEmail();
    }
  });

  modalidadeRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      syncChoiceCardVisuals('modalidade');
      validateModalidade();
    });
  });

  pagamentoRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      syncChoiceCardVisuals('formaPagamento');
      validatePagamento();
    });
  });

  initPlanPreselection(clearGroupError);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (erroGeral) {
      erroGeral.textContent = '';
    }

    const checks = [
      { valid: validateModalidade(), focusTarget: modalidadeRadios[0] },
      { valid: validateNome(), focusTarget: nomeInput },
      { valid: validateDataNascimento(), focusTarget: dataInput },
      { valid: validateEmail(), focusTarget: emailInput },
      { valid: validateWhatsApp(), focusTarget: whatsappInput },
      { valid: validatePagamento(), focusTarget: pagamentoRadios[0] },
    ];

    const firstInvalid = checks.find((item) => !item.valid);
    if (firstInvalid) {
      if (firstInvalid.focusTarget) {
        firstInvalid.focusTarget.focus();
      }
      return;
    }

    const selectedModalidade = modalidadeRadios.find((r) => r.checked);
    const selectedPagamento = pagamentoRadios.find((r) => r.checked);

    const formData = {
      modalidade: selectedModalidade ? selectedModalidade.value : '',
      nome: nomeInput.value.trim(),
      dataNascimento: dataInput.value,
      email: emailInput.value.trim(),
      whatsapp: whatsappInput.value.trim(),
      formaPagamento: selectedPagamento ? selectedPagamento.value : '',
      submittedAt: new Date().toISOString(),
    };

    const submitLabel = submitButton.querySelector('span');
    const originalLabelText = submitLabel ? submitLabel.textContent : '';
    submitButton.disabled = true;
    if (submitLabel) {
      submitLabel.textContent = 'Enviando inscrição...';
    }

    try {
      if (typeof window.submitLeituraAnual2027 !== 'function') {
        throw new Error('Função de envio não encontrada.');
      }

      const resultado = await window.submitLeituraAnual2027(formData);

      if (!resultado || resultado.ok !== true) {
        // Destino ainda não conectado: não dizer que a inscrição foi
        // registrada. Mostra aviso honesto com botão de WhatsApp.
        const fallback = document.getElementById('fallback-state');
        const fallbackLink = document.getElementById('fallback-whatsapp-link');
        if (fallbackLink) {
          const texto =
            'Olá, Sarah! Quero concluir minha inscrição na Leitura Anual 2027. ' +
            'Opção: ' + formData.modalidade +
            '. Nome: ' + formData.nome +
            '. Pagamento: ' + formData.formaPagamento + '.';
          fallbackLink.href =
            'https://wa.me/5586988827270?text=' + encodeURIComponent(texto);
        }
        if (fallback) {
          fallback.classList.remove('d-none');
          fallback.focus();
        }
        submitButton.disabled = false;
        if (submitLabel) {
          submitLabel.textContent = originalLabelText;
        }
        return;
      }

      form.classList.add('d-none');
      if (successSummary) {
        successSummary.textContent =
          'Resumo registrado: ' +
          formData.modalidade +
          ' • Pagamento via ' +
          formData.formaPagamento +
          ' • Contato: ' +
          formData.whatsapp +
          '.';
      }
      if (successState) {
        successState.classList.remove('d-none');
        successState.focus();
      }
    } catch (error) {
      if (erroGeral) {
        erroGeral.textContent =
          'Não foi possível concluir o registro agora. Por favor, tente novamente em instantes.';
      }
      submitButton.disabled = false;
      if (submitLabel) {
        submitLabel.textContent = originalLabelText;
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initInscricaoForm();
});