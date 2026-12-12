'use client';

import React, { useEffect, useRef } from 'react';
import {
  Alignment,
  BlockQuote,
  Bold,
  ClassicEditor,
  Essentials,
  GeneralHtmlSupport,
  Heading,
  Italic,
  Link,
  List,
  Paragraph,
  SourceEditing,
  Strikethrough,
  Table,
  TableToolbar,
  Underline,
  Undo,
} from 'ckeditor5';
import 'ckeditor5/ckeditor5.css';

interface BlogCkEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export function BlogCkEditor({
  value,
  onChange,
  placeholder = 'Write your article content...',
}: BlogCkEditorProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<ClassicEditor | null>(null);
  const onChangeRef = useRef(onChange);
  const latestValueRef = useRef(value);
  const isInternalChangeRef = useRef(false);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    latestValueRef.current = value;
  }, [value]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let destroyed = false;

    const containerEl = document.createElement('div');
    host.innerHTML = '';
    host.appendChild(containerEl);

    ClassicEditor.create(containerEl, {
      licenseKey: 'GPL',
      placeholder,
      initialData: latestValueRef.current || '',
      plugins: [
        Essentials,
        Paragraph,
        Heading,
        Bold,
        Italic,
        Underline,
        Strikethrough,
        Link,
        List,
        BlockQuote,
        Alignment,
        Table,
        TableToolbar,
        GeneralHtmlSupport,
        SourceEditing,
        Undo,
      ],
      toolbar: [
        'undo',
        'redo',
        '|',
        'heading',
        '|',
        'bold',
        'italic',
        'underline',
        'strikethrough',
        '|',
        'link',
        'bulletedList',
        'numberedList',
        'blockQuote',
        'alignment',
        'insertTable',
        '|',
        'sourceEditing',
      ],
      heading: {
        options: [
          { model: 'paragraph', title: 'Paragraph', class: 'ck-heading_paragraph' },
          { model: 'heading2', view: 'h2', title: 'Heading 2', class: 'ck-heading_heading2' },
          { model: 'heading3', view: 'h3', title: 'Heading 3', class: 'ck-heading_heading3' },
        ],
      },
      htmlSupport: {
        allow: [
          {
            name: /.*/,
            attributes: true,
            classes: true,
            styles: true,
          },
        ],
      },
      table: {
        contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells'],
      },
    })
      .then((editor) => {
        if (destroyed) {
          editor.destroy().catch(() => {});
          return;
        }
        editorRef.current = editor;
        editor.model.document.on('change:data', () => {
          const data = editor.getData();
          isInternalChangeRef.current = true;
          latestValueRef.current = data;
          onChangeRef.current(data);
        });
      })
      .catch((err) => {
        console.error('CKEditor init error:', err);
      });

    return () => {
      destroyed = true;
      const inst = editorRef.current;
      editorRef.current = null;
      if (inst) {
        inst.destroy().catch(() => {});
      }
      if (host) host.innerHTML = '';
    };
  }, [placeholder]);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    if (isInternalChangeRef.current) {
      isInternalChangeRef.current = false;
      return;
    }
    const next = value || '';
    if (editor.getData() !== next) {
      editor.setData(next);
    }
  }, [value]);

  return (
    <div className="dale-ckeditor rounded-xl overflow-hidden border border-stone-300 bg-white">
      <div ref={hostRef} />
    </div>
  );
}
