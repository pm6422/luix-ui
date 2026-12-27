/** Works without HTTPS too, but only right after a click. */
function copyWithSelection(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.readOnly = true;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  // A dialog takes the focus back from everything outside it.
  const focused = document.activeElement;
  const parent = focused?.closest('[role="dialog"], [role="alertdialog"]') ?? document.body;
  parent.appendChild(textarea);
  try {
    textarea.focus({ preventScroll: true });
    textarea.setSelectionRange(0, text.length);
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    textarea.remove();
    if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
  }
}

/** Copies a text. Returns whether it worked: show "Copied" only then. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Browsers offer the clipboard only over HTTPS and on localhost.
    return copyWithSelection(text);
  }
}
