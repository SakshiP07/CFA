import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Notes.css';

const Notes = () => {
    const navigate = useNavigate();
    const [notes, setNotes] = useState([]);
    const [activeNote, setActiveNote] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Load notes from Backend
    useEffect(() => {
        const fetchNotes = async () => {
            const token = localStorage.getItem('token');
            if (!token) return;

            try {
                const response = await fetch('http://localhost:5002/api/notes', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setNotes(data);

                    if (data.length > 0) {
                        setActiveNote(data[0]);
                    } else {
                        // Auto-create a note if none exist so user can write immediately
                        const createRes = await fetch('http://localhost:5002/api/notes', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${token}`
                            },
                            body: JSON.stringify({ title: 'New Note', content: ' ' })
                        });
                        if (createRes.ok) {
                            const newNote = await createRes.json();
                            setNotes([newNote]);
                            setActiveNote(newNote);
                        }
                    }

                    localStorage.setItem('user_notes', JSON.stringify(data));
                }
            } catch (error) {
                console.error('Error fetching notes:', error);
            }
        };
        fetchNotes();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Helper to get token
    const getToken = () => localStorage.getItem('token');

    const [saveStatus, setSaveStatus] = useState('idle');

    const titleInputRef = React.useRef(null);

    // Focus title when active note changes (especially new ones)
    useEffect(() => {
        if (activeNote && titleInputRef.current) {
            titleInputRef.current.focus();
        }
    }, [activeNote?._id]);

    const handleCreateNote = async () => {
        const token = getToken();
        if (!token) return alert('Please log in to save notes.');

        // Clear search so new note is visible
        setSearchQuery('');

        try {
            const response = await fetch('http://localhost:5002/api/notes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ title: '', content: ' ' })
            });

            if (response.ok) {
                const newNote = await response.json();
                setNotes([newNote, ...notes]);
                setActiveNote(newNote);
            }
        } catch (error) {
            console.error('Error creating note:', error);
        }
    };

    const handleUpdateNote = (id, field, value) => {
        // Update local state immediately for IO
        const updatedNotes = notes.map(note =>
            note._id === id ? { ...note, [field]: value } : note
        );
        setNotes(updatedNotes);

        if (activeNote && activeNote._id === id) {
            setActiveNote({ ...activeNote, [field]: value });
            // Reset save status if user types again
            if (saveStatus === 'saved') setSaveStatus('idle');
        }
    };

    const handleSaveNote = async () => {
        if (!activeNote) return;
        const token = getToken();
        if (!token) return alert('Please log in.');

        try {
            const response = await fetch(`http://localhost:5002/api/notes/${activeNote._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    title: activeNote.title,
                    content: activeNote.content
                })
            });

            if (response.ok) {
                const savedNote = await response.json();

                // Update local state with server response (sync timestamps etc)
                setNotes(prevNotes => prevNotes.map(n => n._id === savedNote._id ? savedNote : n));
                setActiveNote(savedNote);

                // Visual feedback on button
                setSaveStatus('saved');
                setTimeout(() => setSaveStatus('idle'), 2000);
            }
        } catch (error) {
            console.error('Error updating note:', error);
            alert('Failed to save note');
        }
    };

    const handleDeleteNote = async (id, e) => {
        e.stopPropagation();

        const token = getToken();
        try {
            await fetch(`http://localhost:5002/api/notes/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            const updatedNotes = notes.filter(note => note._id !== id);
            setNotes(updatedNotes);
            if (activeNote && activeNote._id === id) {
                setActiveNote(null);
            }
        } catch (error) {
            console.error('Error deleting note:', error);
        }
    };

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="notes-container">
            <div className="notes-sidebar">
                <div className="notes-header">
                    <h1>My Notes</h1>
                    <div className="header-actions">
                        <button className="icon-btn" onClick={() => navigate('/bookmarked')} title="My Schedule">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                            </svg>
                        </button>
                        <button className="add-note-btn" onClick={handleCreateNote}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>
                </div>
                <div className="notes-search">
                    <input
                        type="text"
                        placeholder="Search notes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="notes-list">
                    {filteredNotes.map(note => (
                        <div
                            key={note._id || note.id}
                            className={`note-item ${activeNote?._id === note._id ? 'active' : ''}`}
                            onClick={() => setActiveNote(note)}
                        >
                            <div className="note-item-header">
                                <h3>{note.title || 'Untitled Note'}</h3>
                                <span className="note-date">{new Date(note.updatedAt || note.date).toLocaleDateString()}</span>
                            </div>
                            <p className="note-preview">{note.content ? note.content.substring(0, 50) + '...' : 'No content'}</p>
                            <button className="delete-note-btn" onClick={(e) => handleDeleteNote(note._id || note.id, e)}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                            </button>
                        </div>
                    ))
                    }
                </div>
            </div>

            <div className="note-editor">
                {activeNote ? (
                    <div className="editor-content">
                        <input
                            type="text"
                            ref={titleInputRef}
                            className="note-title-input"
                            value={activeNote.title}
                            onChange={(e) => handleUpdateNote(activeNote._id, 'title', e.target.value)}
                            placeholder="Note Title"
                        />
                        <div className="note-editor-header">
                            <div className="note-meta">
                                Last edited: {new Date(activeNote.updatedAt || activeNote.date).toLocaleString()}
                            </div>
                            <button
                                className={`save-note-btn ${saveStatus === 'saved' ? 'saved' : ''}`}
                                onClick={handleSaveNote}
                                disabled={saveStatus === 'saved'}
                            >
                                {saveStatus === 'saved' ? 'Saved!' : 'Save'}
                            </button>
                        </div>
                        <textarea
                            className="note-body-textarea"
                            value={activeNote.content}
                            onChange={(e) => handleUpdateNote(activeNote._id, 'content', e.target.value)}
                            placeholder="Start typing your notes here..."
                        />
                    </div>
                ) : (
                    <div className="no-note-selected">
                        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="empty-icon"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                        <h3>Select a note or create a new one</h3>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notes;
