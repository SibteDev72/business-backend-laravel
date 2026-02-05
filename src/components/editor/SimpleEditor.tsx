import React, { useRef, useEffect } from 'react';

interface SimpleEditorProps {
  content: string;
  onChange: (html: string) => void;
}

const SimpleEditor: React.FC<SimpleEditorProps> = ({ content, onChange }) => {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== content) {
      editorRef.current.innerHTML = content;
    }
  }, [content]);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const execCmd = (command: string, value: string | undefined = undefined) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  const insertLink = () => {
    const url = window.prompt('Enter URL:');
    if (url) {
      execCmd('createLink', url);
    }
  };

  const insertImage = () => {
    const url = window.prompt('Enter image URL:');
    if (url) {
      execCmd('insertImage', url);
    }
  };

  return (
    <div style={{ border: '1px solid #d1d5db', borderRadius: '0.5rem', overflow: 'hidden' }}>
      {/* Toolbar */}
      <div style={{
        padding: '0.5rem',
        borderBottom: '1px solid #d1d5db',
        background: '#f9fafb',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.25rem'
      }}>
        <button
          type="button"
          onClick={() => execCmd('bold')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
          title="Bold"
        >
          B
        </button>
        <button
          type="button"
          onClick={() => execCmd('italic')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer',
            fontStyle: 'italic'
          }}
          title="Italic"
        >
          I
        </button>
        <button
          type="button"
          onClick={() => execCmd('underline')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer',
            textDecoration: 'underline'
          }}
          title="Underline"
        >
          U
        </button>
        <button
          type="button"
          onClick={() => execCmd('strikeThrough')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer',
            textDecoration: 'line-through'
          }}
          title="Strikethrough"
        >
          S
        </button>
        <div style={{ width: '1px', background: '#d1d5db', margin: '0 0.25rem' }} />
        <button
          type="button"
          onClick={() => execCmd('formatBlock', '<h1>')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer'
          }}
          title="Heading 1"
        >
          H1
        </button>
        <button
          type="button"
          onClick={() => execCmd('formatBlock', '<h2>')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer'
          }}
          title="Heading 2"
        >
          H2
        </button>
        <button
          type="button"
          onClick={() => execCmd('formatBlock', '<h3>')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer'
          }}
          title="Heading 3"
        >
          H3
        </button>
        <button
          type="button"
          onClick={() => execCmd('formatBlock', '<p>')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer'
          }}
          title="Paragraph"
        >
          P
        </button>
        <div style={{ width: '1px', background: '#d1d5db', margin: '0 0.25rem' }} />
        <button
          type="button"
          onClick={() => execCmd('insertUnorderedList')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer'
          }}
          title="Bullet List"
        >
          • List
        </button>
        <button
          type="button"
          onClick={() => execCmd('insertOrderedList')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer'
          }}
          title="Numbered List"
        >
          1. List
        </button>
        <div style={{ width: '1px', background: '#d1d5db', margin: '0 0.25rem' }} />
        <button
          type="button"
          onClick={insertLink}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer'
          }}
          title="Insert Link"
        >
          🔗 Link
        </button>
        <button
          type="button"
          onClick={insertImage}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer'
          }}
          title="Insert Image"
        >
          🖼️ Image
        </button>
        <div style={{ width: '1px', background: '#d1d5db', margin: '0 0.25rem' }} />
        <button
          type="button"
          onClick={() => execCmd('justifyLeft')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer'
          }}
          title="Align Left"
        >
          ⬅
        </button>
        <button
          type="button"
          onClick={() => execCmd('justifyCenter')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer'
          }}
          title="Align Center"
        >
          ↔
        </button>
        <button
          type="button"
          onClick={() => execCmd('justifyRight')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer'
          }}
          title="Align Right"
        >
          ➡
        </button>
        <div style={{ width: '1px', background: '#d1d5db', margin: '0 0.25rem' }} />
        <button
          type="button"
          onClick={() => execCmd('removeFormat')}
          style={{
            padding: '0.5rem 0.75rem',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: '0.25rem',
            cursor: 'pointer'
          }}
          title="Clear Formatting"
        >
          ❌ Clear
        </button>
      </div>

      {/* Editor Content */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        style={{
          padding: '1rem',
          minHeight: '300px',
          maxHeight: '500px',
          overflowY: 'auto',
          outline: 'none',
          background: 'white'
        }}
        className="editor-content"
      />
    </div>
  );
};

export default SimpleEditor;
