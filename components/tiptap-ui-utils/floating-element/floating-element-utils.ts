import type { Editor } from '@tiptap/react';

export const isElementWithinEditor = (
  editor: Editor | null,
  element: Node | null
) => {
  if (element === null || editor === null) {
    return false;
  }

  const editorWrapper = editor.view.dom.parentElement;
  const editorDom = editor.view.dom;

  if (!editorWrapper) {
    return false;
  }

  return (
    editorWrapper === element ||
    editorDom === element ||
    editorWrapper.contains(element)
  );
};
