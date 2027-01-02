const docsIndex = [{"title": "6. Architecture, Security & Apache 2.0 Scope", "path": "docs/architecture/ARCHITECTURE.html", "category": "Reference", "snippet": "# ZQK Architecture Internals ## Architecture Deep-Dive: Biological Holonic Microkernel For teams orchestrating complex multi-agent swarms, ZQK operates as a high-performance Go **Cellular Operating Sy"}, {"title": "5. Measuring Token ROI & CI Compliance", "path": "docs/demos/SIXTY_SECOND_CAPABILITY.html", "category": "Team & CI", "snippet": "# 60-Second Capability Demo (Buyer / Procurement) **Audience:** Procurement, security reviewers, and engineers evaluating open-core ZQK. **Goal:** Prove durable kernel capability in ~60 seconds of wal"}, {"title": "2. 13-Language Budgeted AST Search (zqk grep)", "path": "docs/guides/POLYGLOT_AST_GREP_GUIDE.html", "category": "Core Workflow", "snippet": "# Polyglot `zqk grep --ast` Structural Code Search Guide > **Audience:** Engineers and autonomous coding agents navigating polyglot repositories (Go, TypeScript/JavaScript, Python, Rust, plus Phase 2 "}, {"title": "1. 60-Second Quickstart (zqk prime)", "path": "docs/onboarding/COMMUNITY_FIRST_RUN.html", "category": "Start Here", "snippet": "# Community First-Run Guide (Agent + Human) **Audience:** Developers and operators getting started with ZQK. **CLI:** Examples use the canonical executable `zqk`. **Kernel Directory:** `.zqk/` stores "}, {"title": "4. Persistent Task Graph & Pre-Commit Gates", "path": "docs/onboarding/FIRST_RUN_OBJECT_TUTORIAL.html", "category": "Core Workflow", "snippet": "# First-Run Object Tutorial (Mint ➔ Promote ➔ Reference Linking ➔ Lifecycle Transitions) **Audience:** Developers and autonomous AI agents getting started with ZQK Knowledge Kernel mutations. **CLI:**"}, {"title": "3. IDE, MCP & Local Ollama Setup", "path": "docs/onboarding/QUICKSTART.html", "category": "Core Workflow", "snippet": "# ZQK Quickstart & MCP Configuration Guide Your AI agents are coding blind. ZQK gives them project awareness, architecture decisions, and guardrails. This guide explains how to connect your AI agent ("}];

function isSafeRelativeHref(href) {
  if (typeof href !== 'string' || href.length === 0) {
    return false;
  }
  const trimmed = href.trim().toLowerCase();
  if (trimmed.startsWith('javascript:') || trimmed.startsWith('data:') || trimmed.startsWith('vbscript:') || trimmed.startsWith('//')) {
    return false;
  }
  return true;
}

function runSearch() {
  const input = document.getElementById('search-input');
  const resultsDiv = document.getElementById('search-results');
  if (!input || !resultsDiv) {
    return;
  }
  const query = input.value.toLowerCase();
  resultsDiv.replaceChildren();
  if (!query || query.length < 2) {
    resultsDiv.style.display = 'none';
    return;
  }
  const rootRel = document.body.getAttribute('data-root-rel') || '';
  const matched = docsIndex.filter(d =>
    String(d.title || '').toLowerCase().includes(query) ||
    String(d.category || '').toLowerCase().includes(query) ||
    String(d.snippet || '').toLowerCase().includes(query)
  );
  if (matched.length === 0) {
    const empty = document.createElement('div');
    empty.style.padding = '12px';
    empty.style.color = '#8b949e';
    empty.textContent = 'No documentation matches found';
    resultsDiv.appendChild(empty);
  } else {
    const frag = document.createDocumentFragment();
    for (const m of matched.slice(0, 20)) {
      const item = document.createElement('div');
      item.className = 'search-result-item';

      const link = document.createElement('a');
      const targetHref = rootRel + String(m.path || '');
      if (isSafeRelativeHref(targetHref)) {
        link.setAttribute('href', targetHref);
      } else {
        link.setAttribute('href', '#');
      }
      link.textContent = String(m.title || '');
      item.appendChild(link);

      const cat = document.createElement('span');
      cat.className = 'search-result-category';
      cat.textContent = ' [' + String(m.category || '') + ']';
      item.appendChild(cat);

      const snippet = document.createElement('p');
      snippet.textContent = String(m.snippet || '') + '...';
      item.appendChild(snippet);

      frag.appendChild(item);
    }
    resultsDiv.appendChild(frag);
  }
  resultsDiv.style.display = 'block';
}

document.addEventListener('click', function(e) {
  const searchBox = document.querySelector('.search-box');
  const resultsDiv = document.getElementById('search-results');
  if (searchBox && resultsDiv && !searchBox.contains(e.target)) {
    resultsDiv.style.display = 'none';
  }
});
