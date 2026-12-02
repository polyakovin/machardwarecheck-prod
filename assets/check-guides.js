import { guideContent } from './check-guide-content.js';
import { appPath } from './routing.js';

const updated = '2026-12-02';
const updatedLabel = updated.split('-').reverse().join('.');
const defaultDescription = 'Test your MacBook screen, keyboard, trackpad, camera, and audio in your browser. Use the macOS guides to check battery health, storage, and more. Your results stay on your device.';

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

export function checkRoute(id) {
  const slug = guideContent[id].heading.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return `/${slug}/`;
}

export function pageMetadata(route, check) {
  if (check) return guideContent[check.id];
  const title = route === '/' ? 'Check your MacBook' : route === '/report' ? 'My report' : 'Page not found';
  return { title: `${title} · Mac Hardware Check`, description: defaultDescription };
}

// Guide copy is plain text. Asterisks mark the few phrases that need emphasis.
function prose(value) {
  return escapeHtml(value).replace(/\*([^*]+)\*/g, '<strong>$1</strong>');
}

function comparisonTable({ heading, conclusion, columns, rows }) {
  return `<section class="guide-section">
    <h2>${escapeHtml(heading)}</h2>
    <p>${prose(conclusion)}</p>
    <div class="guide-table-scroll" tabindex="0" role="region" aria-label="${escapeHtml(heading)}">
      <table>
        <thead><tr><th scope="col">What to compare</th>${columns.map(column => `<th scope="col">${escapeHtml(column)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(([criterion, left, right]) => `<tr><th scope="row">${escapeHtml(criterion)}</th><td>${prose(left)}</td><td>${prose(right)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </section>`;
}

export function renderCheckGuide(id, basePath) {
  const { heading, answer, steps, examples, comparison, limits, references, faq, related, action } = guideContent[id];
  return `<article class="check-guide" aria-labelledby="guide-title">
    <header class="guide-header">
      <h1 id="guide-title">${escapeHtml(heading)}</h1>
      <p class="guide-answer">${prose(answer)}</p>
    </header>
    <section class="guide-section">
      <h2>${escapeHtml(steps[0])}</h2>
      <ol class="guide-how-to">${steps.slice(1).map(step => `<li>${prose(step)}</li>`).join('')}</ol>
    </section>
    <section class="guide-section">
      <h2>${escapeHtml(examples[0])}</h2>
      <div class="guide-examples">${examples.slice(1).map(([input, result]) => `<details><summary>${escapeHtml(input)}</summary><p>${prose(result)}</p></details>`).join('')}</div>
    </section>
    ${comparison ? comparisonTable(comparison) : ''}
    <section class="guide-section">
      <h2>${escapeHtml(limits[0])}</h2>
      ${limits.slice(1).map(paragraph => `<p>${prose(paragraph)}</p>`).join('')}
      <ul class="guide-sources">${references.map(([label, url]) => `<li><a href="${escapeHtml(url)}">${escapeHtml(label)}</a></li>`).join('')}</ul>
    </section>
    <section class="guide-section">
      <h2>Frequently asked questions</h2>
      ${faq.map(([question, response]) => `<div class="guide-faq"><h3>${escapeHtml(question)}</h3><p>${prose(response)}</p></div>`).join('')}
    </section>
    <nav class="guide-section" aria-labelledby="related-checks">
      <h2 id="related-checks">See also</h2>
      <ul class="guide-related">${related.map(relatedId => `<li><a href="${appPath(basePath, checkRoute(relatedId))}">${escapeHtml(guideContent[relatedId].heading)} <span aria-hidden="true">→</span></a></li>`).join('')}</ul>
    </nav>
    <section class="guide-action">
      <div><h2>${escapeHtml(action.heading)}</h2><p>${prose(action.copy)}</p></div>
      <a class="button primary" href="#${action.target}">${escapeHtml(action.label)}</a>
    </section>
    <p class="guide-updated">Updated <time datetime="${updated}">${updatedLabel}</time></p>
  </article>`;
}
