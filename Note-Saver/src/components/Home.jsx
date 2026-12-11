import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { addToPastes, updateToPastes } from '../redux/pasteSlice'
import { formatDate } from '../utils/date'
import Icon from './Icon'

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const pasteId = searchParams.get('pasteId')
  const allPastes = useSelector((state) => state.paste.pastes)
  const initialPaste = allPastes.find((item) => item._id === pasteId)

  return (
    <HomeEditor
      key={pasteId || 'new'}
      pasteId={pasteId}
      allPastes={allPastes}
      initialPaste={initialPaste}
      setSearchParams={setSearchParams}
    />
  )
}

const HomeEditor = ({ pasteId, allPastes, initialPaste, setSearchParams }) => {
  const [title, setTitle] = useState(initialPaste?.title || '')
  const [content, setContent] = useState(initialPaste?.content || '')
  const dispatch = useDispatch()
  const isEditing = Boolean(pasteId)
  const recentPastes = [...allPastes]
    .sort((first, second) => new Date(second.createdAt || 0) - new Date(first.createdAt || 0))
    .slice(0, 3)

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedTitle = title.trim()
    const trimmedContent = content.trim()

    if (!trimmedTitle || !trimmedContent) {
      toast.error('Add a title and a little something to your note.')
      return
    }

    const existingPaste = allPastes.find((item) => item._id === pasteId)
    const paste = {
      title: trimmedTitle,
      content: content.trim(),
      _id: pasteId || Date.now().toString(36),
      createdAt: existingPaste?.createdAt || new Date().toISOString(),
    }

    dispatch(isEditing ? updateToPastes(paste) : addToPastes(paste))
    setTitle('')
    setContent('')
    setSearchParams({})
  }

  function handleClear() {
    setTitle('')
    setContent('')
    if (isEditing) setSearchParams({})
  }

  return (
    <div className="page-wrap">
      <section className="page-heading home-heading">
        <div>
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR QUIET CORNER</span>
          <h1>{isEditing ? 'A fresh take.' : 'Make room for a thought.'}</h1>
          <p>Catch the little things before they drift away.</p>
        </div>
        <div className="heading-note">
          <span className="heading-note-icon"><Icon name="lock" size={17} /></span>
          <span>Just for you</span>
        </div>
      </section>

      <div className="editor-layout">
        <form className="editor-card" onSubmit={handleSubmit}>
          <div className="editor-topline">
            <div className="editor-indicator"><span /> {isEditing ? 'EDITING NOTE' : 'NEW NOTE'}</div>
            <span className="autosave-note"><Icon name="check" size={15} /> Private to this device</span>
          </div>

          <label className="field-label" htmlFor="note-title">Give it a title</label>
          <input
            id="note-title"
            className="title-input"
            type="text"
            placeholder="A thought worth keeping..."
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={100}
            autoComplete="off"
          />

          <div className="content-label-row">
            <label className="field-label" htmlFor="note-content">Let it out</label>
            <span className="character-count">{content.length.toLocaleString()} characters</span>
          </div>
          <textarea
            id="note-content"
            className="content-input"
            placeholder="Start wherever you are..."
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={10}
          />

          <div className="editor-footer">
            <span className="editor-hint"><Icon name="clock" size={15} /> No pressure. Pick this up anytime.</span>
            <div className="editor-actions">
              {(title || content || isEditing) && (
                <button className="button button-quiet" type="button" onClick={handleClear}>
                  Clear
                </button>
              )}
              <button className="button button-primary" type="submit">
                <Icon name={isEditing ? 'check' : 'plus'} size={18} />
                {isEditing ? 'Save changes' : 'Save note'}
              </button>
            </div>
          </div>
        </form>

        <aside className="writing-aside">
          <div className="aside-card thought-card">
            <div className="thought-sparkle"><Icon name="compose" size={19} /></div>
            <span className="aside-kicker">A GENTLE REMINDER</span>
            <h2>Your thoughts don’t need to be perfect. They just need a place to land.</h2>
            <div className="thought-line" />
            <p>Write a sentence, a plan, or absolutely nothing important. It all belongs here.</p>
          </div>
          <div className="aside-card count-card">
            <span className="count-label">GATHERED HERE</span>
            <strong>{allPastes.length.toString().padStart(2, '0')}</strong>
            <span className="count-caption">{allPastes.length === 1 ? 'note saved' : 'notes saved'}</span>
            <Link to="/pastes" className="text-link">See your collection <span aria-hidden="true">→</span></Link>
          </div>
        </aside>
      </div>

      <section className="recent-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A FEW RECENT THOUGHTS</span>
            <h2>Back to what matters</h2>
          </div>
          {allPastes.length > 0 && <Link className="text-link" to="/pastes">View all <span aria-hidden="true">→</span></Link>}
        </div>
        {recentPastes.length > 0 ? (
          <div className="recent-grid">
            {recentPastes.map((paste, index) => (
              <Link
                className={`recent-card recent-card-${index + 1}`}
                to={`/pastes/${paste._id}`}
                key={paste._id}
              >
                <span className="recent-date">{formatDate(paste.createdAt)}</span>
                <h3>{paste.title}</h3>
                <p>{paste.content}</p>
                <span className="recent-open">Open note <span aria-hidden="true">↗</span></span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="recent-empty">
            <span className="empty-icon"><Icon name="notes" size={21} /></span>
            <div><strong>Your first note is waiting.</strong><p>It’ll show up here once you save it.</p></div>
          </div>
        )}
      </section>
    </div>
  )
}

export default Home
