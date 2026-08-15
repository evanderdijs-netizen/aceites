const WHATSAPP_NUMBER = '584242719349';
const DEFAULT_MESSAGE = 'Hola, quiero cotizar productos para mi carro.';

/**
 * Builds a wa.me link from a message, always falling back to a safe
 * default so a link never ends up with "undefined", "null" or empty text.
 */
function buildWhatsAppLink(message) {
  const clean = typeof message === 'string' ? message.trim() : '';
  const finalMessage = clean.length > 0 ? clean : DEFAULT_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(finalMessage)}`;
}

/** Reads a form field safely: never returns "undefined"/"null", only a trimmed string or ''. */
function readField(form, name) {
  const field = form.elements.namedItem(name);
  if (!field || typeof field.value !== 'string') return '';
  return field.value.trim();
}

/** Joins non-empty "Label: value" lines only — empty fields are simply omitted. */
function buildDetailLines(pairs) {
  return pairs
    .filter(([, value]) => value && value.length > 0)
    .map(([label, value]) => `${label}: ${value}`);
}

/** "Label:\nContent" block, or '' (omitted entirely) when content is empty. */
function buildBlock(label, content) {
  if (!content) return '';
  return `${label}:\n${content}`;
}

function wireStaticWhatsAppLinks() {
  document.querySelectorAll('[data-wa]').forEach((el) => {
    const message = el.getAttribute('data-wa-message') || DEFAULT_MESSAGE;
    el.setAttribute('href', buildWhatsAppLink(message));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });
}

/**
 * Shows the "Motor" field only when the user confirms they know it ("Sí").
 * Switching to "No sé" (or back to unanswered) hides and clears it, so a
 * stale value never leaks into the WhatsApp message.
 */
function wireMotorToggle() {
  const form = document.getElementById('quote-form');
  const motorField = document.getElementById('motor-field');
  const motorInput = document.getElementById('q-motor');
  if (!form || !motorField || !motorInput) return;

  form.querySelectorAll('input[name="motor-sabe"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      if (radio.checked && radio.value === 'si') {
        motorField.hidden = false;
        motorInput.focus();
      } else if (radio.checked) {
        motorField.hidden = true;
        motorInput.value = '';
      }
    });
  });
}

function wireQuoteForm() {
  const form = document.getElementById('quote-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const marca = readField(form, 'marca');
    const modelo = readField(form, 'modelo');
    const anio = readField(form, 'anio');
    const kilometraje = readField(form, 'kilometraje');
    const motorField = document.getElementById('motor-field');
    const sabeMotor = !motorField.hidden;
    const motor = sabeMotor ? readField(form, 'motor') : '';
    const motorRadio = form.querySelector('input[name="motor-sabe"]:checked');
    const necesidades = Array.from(
      form.querySelectorAll('input[name="necesidad"]:checked')
    )
      .map((input) => input.value)
      .filter(Boolean);
    const intencionRadio = form.querySelector('input[name="intencion"]:checked');

    const blocks = [];

    const carro = [marca, modelo, anio].filter(Boolean).join(' ');
    blocks.push(buildBlock('Carro', carro));

    blocks.push(buildBlock('Kilometraje aproximado', kilometraje));

    if (motorRadio && motorRadio.value === 'si' && motor) {
      blocks.push(buildBlock('Motor', motor));
    } else if (motorRadio && motorRadio.value === 'no') {
      blocks.push(buildBlock('Motor', 'No lo sé'));
    }

    if (necesidades.length > 0) {
      blocks.push(buildBlock('Necesito', necesidades.map((n) => `- ${n}`).join('\n')));
    }

    if (intencionRadio) {
      blocks.push(buildBlock('Quiero', intencionRadio.value));
    }

    const nonEmptyBlocks = blocks.filter(Boolean);

    let message = 'Hola, vengo del cotizador de Aceites, Filtros y Más.';
    if (nonEmptyBlocks.length > 0) {
      message += `\n\n${nonEmptyBlocks.join('\n\n')}\n\n¿Me pueden indicar qué opciones corresponden y el precio?`;
    } else {
      message += ' Todavía no tengo los datos de mi carro a la mano, ¿me ayudan a identificarlos?';
    }

    window.open(buildWhatsAppLink(message), '_blank', 'noopener');
  });
}

function wireWholesaleForm() {
  const form = document.getElementById('wholesale-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nombre = readField(form, 'nombre');
    const negocio = readField(form, 'negocio');
    const whatsapp = readField(form, 'whatsapp');

    const lines = buildDetailLines([
      ['Nombre', nombre],
      ['Negocio', negocio],
      ['WhatsApp de contacto', whatsapp],
    ]);

    let message = 'Hola, quiero información sobre compras al mayor.';
    if (lines.length > 0) {
      message += `\n${lines.join('\n')}`;
    }

    window.open(buildWhatsAppLink(message), '_blank', 'noopener');
  });
}

function wireHowToArrive() {
  const link = document.getElementById('how-to-arrive');
  if (!link) return;

  const query = encodeURIComponent(
    'Aceites, Filtros y Más, Av. Madrid, La California Norte, Caracas, Venezuela'
  );
  link.href = `https://www.google.com/maps/search/?api=1&query=${query}`;
}

document.addEventListener('DOMContentLoaded', () => {
  wireStaticWhatsAppLinks();
  wireMotorToggle();
  wireQuoteForm();
  wireWholesaleForm();
  wireHowToArrive();
});
