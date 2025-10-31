function html_to_plain_text(params) {
let htmlContent = params.htmlContent;

// Create a temporary DOM element to parse HTML
let tempDiv = document.createElement('div');
tempDiv.innerHTML = htmlContent;

// Extract text content and preserve line breaks
let textContent = tempDiv.textContent || tempDiv.innerText || '';

// Clean up extra whitespace and normalize line breaks
textContent = textContent.replace(/\s+/g, ' ').trim();

// Replace common HTML entities with their text equivalents
textContent = textContent
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&hellip;/g, '...')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–');

// Convert multiple spaces to single spaces and normalize line breaks
textContent = textContent.replace(/[ \t]+/g, ' ');
textContent = textContent.replace(/(\r\n|\r|\n)+/g, '\n');

return textContent;