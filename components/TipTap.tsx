
import { Editor, EditorContent, BubbleMenu, useEditor, FloatingMenu, } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import CharacterCount from '@tiptap/extension-character-count'
import Placeholder from '@tiptap/extension-placeholder'
import React, {useEffect} from 'react'
import './tiptap.module.scss'

const limit = 280

const TipTap = ({content, readOnly, onChange} : {content: string, readOnly: boolean, onChange: any}) => {
const editor = useEditor({
    content,
    editable: !readOnly, // Set the editable prop based on the readOnly prop
    // ...other options
    autofocus: 'end',
    extensions: [
        StarterKit,
        CharacterCount.configure({
            limit,
        }),
        Placeholder.configure({
            placeholder: 'Start typing here...', // Your placeholder text
            // You can add additional placeholder configuration options here
        }),
    ],
    onUpdate: ({ editor }) => {
        const html = editor.getHTML();
        //console.log("Current content:", html);
        // Here you can handle the change, like updating a state or calling an API
        onChange(html)
    },
    editorProps: {
        attributes: {
          class: 'focus:outline-none',
        },
    },
    })
//   const editor = new Editor({
//     content,
//     editable: !readOnly, // Set the editable prop based on the readOnly prop
//     // ...other options
//     extensions: [
//         StarterKit,
//         CharacterCount.configure({
//             limit,
//           }),
//     ],
//     onUpdate: ({ editor }) => {
//         const html = editor.getHTML();
//         console.log("Current content:", html);
//         // Here you can handle the change, like updating a state or calling an API
//         onChange(html)
//     }
//   });
// useEffect(() => {
//     if (editor) {
//       editor.focus();
//     }
//   }, [editor]);

if (!editor) {
  return null
}

  return (
    <React.Fragment>
      {!readOnly && <div className='flex gap-x-2 flex-wrap max-w-full gap-y-1'>
          <button
            onClick={() => editor.chain().focus().toggleBold().run()}
            disabled={
              !editor.can()
                .chain()
                .focus()
                .toggleBold()
                .run()
            }
            className={editor.isActive('bold') ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1' 
            : 
            'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
          >
            Bold
            {/* <FontBoldIcon/> */}
          </button>
          <button
            onClick={() => editor.chain().focus().toggleItalic().run()}
            disabled={
              !editor.can()
                .chain()
                .focus()
                .toggleItalic()
                .run()
            }
            className={editor.isActive('italic') 
            ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
             : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
          >
            italic
          </button>
          <button
        onClick={() => editor.chain().focus().toggleStrike().run()}
        disabled={
          !editor.can()
            .chain()
            .focus()
            .toggleStrike()
            .run()
        }
        className={editor.isActive('strike')
        ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
        : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
      >
        strike
      </button>
      <button
        onClick={() => editor.chain().focus().toggleCode().run()}
        disabled={
          !editor.can()
            .chain()
            .focus()
            .toggleCode()
            .run()
        }
        className={editor.isActive('code')
        ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
        : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
      >
        code
      </button>
      <button onClick={() => editor.chain().focus().unsetAllMarks().run()} 
      className='text-sm border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'>
        clear marks
      </button>
      <button onClick={() => editor.chain().focus().clearNodes().run()}
      className='text-sm border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'>
        clear nodes
      </button>
      <button
        onClick={() => editor.chain().focus().setParagraph().run()}
        className={editor.isActive('paragraph') 
        ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
        : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1'}
      >
        paragraph
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={editor.isActive('heading', { level: 1 }) 
        ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
        : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
      >
        h1
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={editor.isActive('heading', { level: 2 }) 
        ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
        : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
      >
        h2
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className={editor.isActive('heading', { level: 3 }) 
        ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
        : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
      >
        h3
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
        className={editor.isActive('heading', { level: 4 }) 
        ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
        : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
      >
        h4
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 5 }).run()}
        className={editor.isActive('heading', { level: 5 }) 
        ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
        : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
      >
        h5
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 6 }).run()}
        className={editor.isActive('heading', { level: 6 }) 
        ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
        : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
      >
        h6
      </button>
      <button
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={editor.isActive('bulletList') 
        ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
        : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
      >
        bullet list
      </button>
      <button
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={editor.isActive('orderedList') 
        ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
        : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
      >
        ordered list
      </button>
      <button
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        className={editor.isActive('codeBlock') 
        ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
        : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
      >
        code block
      </button>
      <button
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        className={editor.isActive('blockquote') 
        ? 'bg-slate-600 text-white text-sm border-2 rounded-xl border-slate-600 p-1'
        : 'text-sm text-black border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'}
      >
        blockquote
      </button>
      <button onClick={() => editor.chain().focus().setHorizontalRule().run()}
      className='text-sm border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'>
        horizontal rule
      </button>
      <button onClick={() => editor.chain().focus().setHardBreak().run()}
      className='text-sm border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'>
        hard break
      </button>
      <button
        onClick={() => editor.chain().focus().undo().run()}
        disabled={
          !editor.can()
            .chain()
            .focus()
            .undo()
            .run()
        } className='text-sm border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'>
        undo
      </button>
      <button
        onClick={() => editor.chain().focus().redo().run()}
        disabled={
          !editor.can()
            .chain()
            .focus()
            .redo()
            .run()
        } className='text-sm border-2 rounded-xl border-slate-600 p-1 hover:bg-slate-400'
      >
        redo
      </button>
      </div>}
      <EditorContent content={content} editor={editor} className='mt-2' />
      {!readOnly && <div className="character-count text-sm mt-2">
        {editor?.storage.characterCount.characters()}/{limit}
      </div>}
    </React.Fragment>
    
  )
}

export default TipTap