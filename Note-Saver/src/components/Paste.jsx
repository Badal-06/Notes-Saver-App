import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { removeFromPastes } from '../redux/pasteSlice'
import { formatDate } from '../utils/date'
import Icon from './Icon'

const cardStyles = ['note-card-lilac', 'note-card-sand', 'note-card-sage', 'note-card-rose']

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes)
  const dispatch = useDispatch()
  const [searchTerm, setSearchTerm] = useState('')

  const filteredPastes = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    return [...pastes]
      .filter((paste) => `${paste.title} ${paste.content}`.toLowerCase().includes(query))
      .sort((first, second) => new Date(second.createdAt || 0) - new Date(first.createdAt || 0))
  }, [pastes, searchTerm])

  async function copyNote(paste) {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard access is unavailable.')
      await navigator.clipboard.writeText(paste.content)
      toast.success('Note copied to clipboard')
    } catch {
      toast.error('Could not copy this note. Check your browser permissions and try again.')
    }
  }

  async function shareNote(paste) {
    const shareText = `📋 ${paste.title}\n\n${paste.content}`

    if (navigator.share) {
      try {
        await navigator.share({ title: paste.title, text: paste.content })
        toast.success('Note shared')
      } catch (error) {
        if (error?.name !== 'AbortError') toast.error('Could not share this note.')
      }
      return
    }

    try {
      if (!navigator.clipboard) throw new Error('Clipboard access is unavailable.')
      await navigator.clipboard.writeText(shareText)
      toast.success('Share text copied to clipboard')
    } catch {
      toast.error('Could not share this note. Check your browser permissions and try again.')
    }
  }

  const isSearching = searchTerm.trim().length > 0

  return (
    <div className="page-wrap notes-page">
      <section className="page-heading notes-heading">
        <div>
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR COLLECTION</span>
          <h1>All the little things.</h1>
          <p>A home for everything you wanted to remember.</p>
        </div>
        <Link to="/" className="button button-primary heading-button"><Icon name="plus" size={18} /> New note</Link>
      </section>

      <div className="collection-toolbar">
        <div className="collection-summary">
          <span className="collection-total">{pastes.length.toString().padStart(2, '0')}</span>
          <span>{pastes.length === 1 ? 'note in your collection' : 'notes in your collection'}</span>
        </div>
        <label className="search-field">
          <Icon name="search" size={18} />
          <input
            type="search"
            placeholder="Search your notes..."
            aria-label="Search notes by title or content"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          {searchTerm && (
            <button type="button" className="search-clear" onClick={() => setSearchTerm('')} aria-label="Clear search">
              ×
            </button>
          )}
        </label>
      </div>

      {filteredPastes.length > 0 ? (
        <div className="note-grid">
          {filteredPastes.map((paste, index) => (
            <article className={`note-card ${cardStyles[index % cardStyles.length]}`} key={paste._id}>
              <div className="note-card-meta">
                <span className="note-type"><Icon name="notes" size={14} /> NOTE</span>
                <span>{formatDate(paste.createdAt)}</span>
              </div>
              <Link to={`/pastes/${paste._id}`} className="note-card-main">
                <h2>{paste.title}</h2>
                <p>{paste.content}</p>
              </Link>
              <div className="note-card-footer">
                <Link to={`/pastes/${paste._id}`} className="note-open-link">
                  Read note <span aria-hidden="true">↗</span>
                </Link>
                <div className="note-actions" aria-label={`Actions for ${paste.title}`}>
                  <Link to={`/?pasteId=${paste._id}`} className="icon-button" aria-label={`Edit ${paste.title}`} title="Edit">
                    <Icon name="compose" size={17} />
                  </Link>
                  <button type="button" className="icon-button" onClick={() => copyNote(paste)} aria-label={`Copy ${paste.title}`} title="Copy">
                    <Icon name="copy" size={17} />
                  </button>
                  <button type="button" className="icon-button" onClick={() => shareNote(paste)} aria-label={`Share ${paste.title}`} title="Share">
                    <Icon name="share" size={17} />
                  </button>
                  <button type="button" className="icon-button danger-action" onClick={() => dispatch(removeFromPastes(paste._id))} aria-label={`Delete ${paste.title}`} title="Delete">
                    <Icon name="trash" size={17} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="collection-empty">
          <span className="empty-illustration"><Icon name={isSearching ? 'search' : 'notes'} size={26} /></span>
          <h2>{isSearching ? 'Nothing found this time.' : 'A fresh page, just for you.'}</h2>
          <p>
            {isSearching
              ? 'Try another word or search for a phrase inside a note.'
              : 'Save your first thought and it’ll find a home here.'}
          </p>
          {isSearching ? (
            <button type="button" className="button button-secondary" onClick={() => setSearchTerm('')}>Clear search</button>
          ) : (
            <Link to="/" className="button button-primary"><Icon name="plus" size={18} /> Write a note</Link>
          )}
        </div>
      )}
    </div>
  )
}

export default Paste
