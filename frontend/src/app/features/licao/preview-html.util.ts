/**
 * Prepara o documento HTML que vai para o <iframe sandbox="" [srcdoc]>.
 *
 * Dentro do iframe sandboxed, um <img src="..."> aponta para um arquivo que não
 * existe e aparece o ícone de imagem quebrada com o texto do alt. Aqui cada
 * <img> vira um bloco de placeholder com o texto do alt.
 *
 * Recebe o documento COMPLETO (o que gerarHtmlDocumento / gerarCssDocumento
 * devolvem) e injeta o estilo do placeholder dentro do <head>.
 */

const PLACEHOLDER_STYLE = `<style>
  .nt-img {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 6px 0;
    padding: 10px 12px;
    background: #eef0ff;
    border: 2px dashed #9aa0e6;
    border-radius: 10px;
    color: #4a4f8f;
    font-size: 13px;
  }
</style>`;

function escaparHtml(texto: string): string {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function prepararPreviewHtml(doc: string | null | undefined): string {
  if (!doc) {
    return '';
  }

  let trocou = false;

  const semImagens = doc.replace(/<img\b[^>]*>/gi, (tag) => {
    trocou = true;
    const alt = /\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(tag);
    const texto = (alt?.[1] ?? alt?.[2] ?? 'Imagem').trim() || 'Imagem';
    const seguro = escaparHtml(texto);
    return `<div class="nt-img" role="img" aria-label="${seguro}">🖼️ <span>${seguro}</span></div>`;
  });

  if (!trocou) {
    return doc;
  }

  // Injeta o estilo dentro do <head> (ou no começo, se o documento não tiver head).
  if (/<\/head>/i.test(semImagens)) {
    return semImagens.replace(/<\/head>/i, `${PLACEHOLDER_STYLE}</head>`);
  }

  return PLACEHOLDER_STYLE + semImagens;
}