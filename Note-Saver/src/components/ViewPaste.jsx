import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { formatDate } from '../utils/date'
import Icon from './Icon'

const ViewPaste = () => {
  const { id } = useParams()
  const paste = useSelector((state) => state.paste.pastes.find((item) => item._id === id))
  const [copied, setCopied] = useState(false)

  async function copyNote() {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard access is unavailable.')
      await navigator.clipboard.writeText(paste.content)
      setCopied(true)
      toast.success('Note copied to clipboard')
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      toast.error('Could not copy this note. Check your browser permissions and try again.')
    }
  }

  if (!paste) {
    return (
      <div className="page-wrap">
        <div className="collection-empty not-found">
          <span className="empty-illustration"><Icon name="notes" size={26} /></span>
          <h1>This note wandered off.</h1>
          <p>It may have been deleted, or the link might be out of date.</p>
          <Link to="/pastes" className="button button-primary">Back to your notes</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page-wrap view-page">
      <Link to="/pastes" className="back-link"><Icon name="arrow" size={17} /> Back to all notes</Link>
      <article className="view-card">
        <div className="view-topline">
          <span className="note-type"><Icon name="notes" size={14} /> NOTE</span>
          <span className="view-date"><Icon name="clock" size={15} /> Saved {formatDate(paste.createdAt)}</span>
        </div>
        <h1>{paste.title}</h1>
        <div className="view-divider" />
        <div className="view-content">{paste.content}</div>
        <footer className="view-footer">
          <span>Kept safe on this device.</span>
          <div className="view-actions">
            <Link to={`/?pasteId=${paste._id}`} className="button button-secondary">
              <Icon name="compose" size={17} /> Edit note
            </Link>
            <button type="button" className="button button-primary" onClick={copyNote}>
              <Icon name={copied ? 'check' : 'copy'} size={17} /> {copied ? 'Copied' : 'Copy note'}
            </button>
          </div>
        </footer>
      </article>
    </div>
  )
}

export default ViewPaste
