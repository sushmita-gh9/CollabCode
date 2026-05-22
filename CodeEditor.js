import React, { useEffect, useRef, useCallback } from "react";
import { EditorState } from "@codemirror/state";
import { EditorView, keymap, lineNumbers, highlightActiveLineGutter, highlightSpecialChars, drawSelection, dropCursor, rectangularSelection, crosshairCursor, highlightActiveLine } from "@codemirror/view";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { foldGutter, indentOnInput, syntaxHighlighting, defaultHighlightStyle, bracketMatching, foldKeymap } from "@codemirror/language";
import { autocompletion, completionKeymap, closeBrackets, closeBracketsKeymap } from "@codemirror/autocomplete";
import { searchKeymap, highlightSelectionMatches } from "@codemirror/search";
import { lintKeymap } from "@codemirror/lint";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView as EV } from "@codemirror/view";
import { getLanguage } from "../utils/languages";

const lightTheme = EV.theme({
  "&": { backgroundColor: "#fafafa", color: "#24292e", height: "100%" },
  ".cm-content": { caretColor: "#24292e", fontFamily: "'JetBrains Mono', 'Fira Code', monospace", fontSize: "14px" },
  ".cm-cursor": { borderLeftColor: "#24292e" },
  ".cm-gutters": { backgroundColor: "#f0f0f0", color: "#999", border: "none", borderRight: "1px solid #e1e4e8" },
  ".cm-lineNumbers .cm-gutterElement": { minWidth: "3em", padding: "0 8px" },
  ".cm-activeLineGutter": { backgroundColor: "#e8f4fd" },
  ".cm-activeLine": { backgroundColor: "#e8f4fd40" },
  ".cm-selectionBackground": { backgroundColor: "#b3d4ff !important" },
  ".cm-focused .cm-selectionBackground": { backgroundColor: "#b3d4ff !important" },
  ".cm-matchingBracket": { backgroundColor: "#cce5ff", outline: "1px solid #74b0ff" },
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": { overflow: "auto", fontFamily: "'JetBrains Mono', 'Fira Code', monospace" },
}, { dark: false });

const darkTheme = EV.theme({
  "&": { backgroundColor: "#0d1117", color: "#c9d1d9", height: "100%" },
  ".cm-content": { caretColor: "#c9d1d9", fontFamily: "'JetBrains Mono', 'Fira Code', monospace", fontSize: "14px" },
  ".cm-cursor": { borderLeftColor: "#58a6ff" },
  ".cm-gutters": { backgroundColor: "#0d1117", color: "#484f58", border: "none", borderRight: "1px solid #21262d" },
  ".cm-lineNumbers .cm-gutterElement": { minWidth: "3em", padding: "0 8px" },
  ".cm-activeLineGutter": { backgroundColor: "#161b22" },
  ".cm-activeLine": { backgroundColor: "#161b2240" },
  ".cm-selectionBackground": { backgroundColor: "#264f78 !important" },
  ".cm-focused .cm-selectionBackground": { backgroundColor: "#264f78 !important" },
  ".cm-matchingBracket": { backgroundColor: "#0d419d40", outline: "1px solid #388bfd" },
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": { overflow: "auto", fontFamily: "'JetBrains Mono', 'Fira Code', monospace" },
}, { dark: true });

export default function CodeEditor({ code, language, theme, onChange, onCursorMove, remoteCursors }) {
  const editorRef = useRef(null);
  const viewRef = useRef(null);
  const isExternalUpdate = useRef(false);
  const remoteWidgetsRef = useRef([]);

  const setupEditor = useCallback(() => {
    if (!editorRef.current) return;
    if (viewRef.current) viewRef.current.destroy();

    const langConfig = getLanguage(language);
    const themeExt = theme === "dark" ? [oneDark, darkTheme] : [lightTheme];

    const updateListener = EV.updateListener.of((update) => {
      if (update.docChanged && !isExternalUpdate.current) {
        const newCode = update.state.doc.toString();
        onChange(newCode);
      }
      if (update.selectionSet && onCursorMove) {
        const sel = update.state.selection.main;
        const line = update.state.doc.lineAt(sel.head);
        onCursorMove(
          { line: line.number - 1, ch: sel.head - line.from },
          sel.from !== sel.to ? { anchor: sel.anchor, head: sel.head } : null
        );
      }
    });

    const state = EditorState.create({
      doc: code,
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightSpecialChars(),
        history(),
        foldGutter(),
        drawSelection(),
        dropCursor(),
        EditorState.allowMultipleSelections.of(true),
        indentOnInput(),
        syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
        bracketMatching(),
        closeBrackets(),
        autocompletion(),
        rectangularSelection(),
        crosshairCursor(),
        highlightActiveLine(),
        highlightSelectionMatches(),
        keymap.of([
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...searchKeymap,
          ...historyKeymap,
          ...foldKeymap,
          ...completionKeymap,
          ...lintKeymap,
          indentWithTab,
        ]),
        langConfig.extension,
        ...themeExt,
        updateListener,
        EV.lineWrapping,
      ],
    });

    viewRef.current = new EditorView({ state, parent: editorRef.current });
  }, [language, theme]); // eslint-disable-line react-hooks/exhaustive-deps

  // Initial setup & language/theme changes
  useEffect(() => {
    setupEditor();
    return () => viewRef.current?.destroy();
  }, [setupEditor]);

  // External code changes (from collaborators)
  useEffect(() => {
    if (!viewRef.current) return;
    const current = viewRef.current.state.doc.toString();
    if (current !== code) {
      isExternalUpdate.current = true;
      viewRef.current.dispatch({
        changes: { from: 0, to: current.length, insert: code },
      });
      isExternalUpdate.current = false;
    }
  }, [code]);

  return (
    <div
      ref={editorRef}
      style={{ height: "100%", width: "100%", overflow: "hidden" }}
      className="code-editor-container"
    />
  );
}
