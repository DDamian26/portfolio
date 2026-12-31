/**
 * Audit form: checks in the page language, one message under each wrong field, focus on the first.
 * Nothing the visitor typed is ever cleared.
 *
 * - Without this script the browser's own checks run, so `novalidate` is only set here.
 * - A form marked data-demo (dev and preview builds before form delivery exists) sends nothing and
 *   says so in the status line, as the reference does.
 * - Otherwise it posts to the form's action. On success the visitor lands on the thank-you page; on
 *   failure the error text appears and the form keeps its data.
 */
type Field = HTMLInputElement | HTMLSelectElement;

const EMAIL = /^\S+@\S+\.\S+$/;

export function initForm(): void {
  const f = document.querySelector<HTMLFormElement>('[data-form]');
  const state = f?.querySelector<HTMLElement>('.form-state');
  const btn = f?.querySelector<HTMLButtonElement>('button[type=submit]');
  if (!f || !state || !btn) return;
  f.noValidate = true;
  const started = Date.now();
  const msgs = state.dataset;
  const fields = [...f.querySelectorAll<Field>('input[id], select[id]')];

  const problem = (el: Field): string => {
    if (el instanceof HTMLInputElement && el.type === 'checkbox') return el.required && !el.checked ? (msgs.msgConsent ?? '') : '';
    const v = el.value.trim();
    if (el.required && !v) return msgs.msgRequired ?? '';
    if (el instanceof HTMLInputElement && el.type === 'email' && v && !EMAIL.test(v)) return msgs.msgEmail ?? '';
    return '';
  };

  const mark = (el: Field, bad: string) => {
    const out = document.getElementById(`${el.id}-msg`);
    el.setAttribute('aria-invalid', bad ? 'true' : 'false');
    if (!out) return;
    out.textContent = bad;
    out.hidden = !bad;
    if (bad) el.setAttribute('aria-describedby', out.id);
    else el.removeAttribute('aria-describedby');
  };

  // A field marked wrong clears its message as soon as it is right. It never gains one while typing.
  const recheck = (e: Event) => {
    const el = e.target as Field;
    if (el.getAttribute('aria-invalid') === 'true' && !problem(el)) mark(el, '');
  };
  f.addEventListener('input', recheck);
  f.addEventListener('change', recheck);

  initKnown(f);

  const say = (text: string, err: boolean) => {
    state.classList.toggle('err', err);
    state.textContent = text;
  };

  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    let first: Field | null = null;
    let firstMsg = '';
    for (const el of fields) {
      const bad = problem(el);
      mark(el, bad);
      if (bad && !first) {
        first = el;
        firstMsg = bad;
      }
    }
    if (first) {
      say(firstMsg, true);
      first.focus();
      return;
    }
    if (f.hasAttribute('data-demo')) {
      say(msgs.msgDemo ?? '', false);
      return;
    }

    const label = btn.textContent ?? '';
    btn.disabled = true;
    btn.textContent = btn.dataset.sending ?? label;
    say('', false);
    try {
      const body = new FormData(f);
      body.set('elapsed', String(Date.now() - started));
      const res = await fetch(f.action, { method: 'POST', body, headers: { accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      location.assign(f.dataset.thanks ?? '/');
    } catch {
      btn.disabled = false;
      btn.textContent = label;
      say(msgs.msgError ?? '', true);
    }
  });
}

/**
 * What the page already knows: the trade, the town and the package, pressed higher up and written
 * into the form's three optional fields by tell() (util.ts). One line sums them up in place of the
 * fields. "Zmień" opens the fields. While the trade is unknown, two buttons ask for it.
 */
function initKnown(f: HTMLFormElement): void {
  const box = f.querySelector<HTMLElement>('[data-known]');
  const line = f.querySelector<HTMLElement>('[data-known-line]');
  const change = f.querySelector<HTMLButtonElement>('[data-known-change]');
  const fields = f.querySelector<HTMLElement>('[data-known-fields]');
  const ask = f.querySelector<HTMLElement>('[data-ask]');
  const industry = f.querySelector<HTMLSelectElement>('[name=industry]');
  const town = f.querySelector<HTMLInputElement>('[name=town]');
  const pkg = f.querySelector<HTMLSelectElement>('[name=package]');
  const goal = f.querySelector<HTMLInputElement>('[name=goal]');
  if (!box || !line || !change || !fields || !ask || !industry || !town || !pkg || !goal) return;
  const example = goal.placeholder;
  const label = (s: HTMLSelectElement) => s.selectedOptions[0]?.text ?? '';
  let open = false;

  const update = () => {
    const known = [
      industry.value && label(industry).charAt(0).toLowerCase() + label(industry).slice(1),
      town.value.trim(),
      pkg.value !== 'unknown' && (box.dataset.packageName ?? '{name}').replace('{name}', label(pkg)),
    ].filter(Boolean);
    line.textContent = known.join(', ') + (known.length ? '.' : '');
    box.hidden = open || !known.length;
    fields.hidden = !open;
    ask.hidden = open || Boolean(industry.value);
    goal.placeholder = (industry.value === 'renovation' && goal.dataset.phRenovation) || example;
  };
  [industry, town, pkg].forEach((el) => el.addEventListener('change', update));
  ask.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('[data-ask-trade]');
    if (!b) return;
    industry.value = b.dataset.askTrade ?? '';
    update();
    change.focus();
  });
  change.addEventListener('click', () => {
    open = true;
    update();
    industry.focus();
  });
  update();
}
