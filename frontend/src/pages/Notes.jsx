import React, { useEffect, useState, useContext } from 'react';
import { Authcontext } from '../context/Authcontext';

export default function Notes() {
  const { api, logout } = useContext(Authcontext);
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const [editing, setEditing] = useState(null);

  // Load all notes on mount
  useEffect(() => {
    fetchNotes();
    // eslint-disable-next-line
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await api.get('/notes');
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/notes/${editing}`, form);
        setEditing(null);
      } else {
        await api.post('/notes', form);
      }
      setForm({ title: '', description: '' });
      fetchNotes();
    } catch (err) {
      alert('Error saving note');
    }
  };

  const editNote = (note) => {
    setForm({ title: note.title, description: note.description });
    setEditing(note._id);
  };

  const deleteNote = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;
    try {
      await api.delete(`/notes/${id}`);
      fetchNotes();
    } catch (err) {
      alert('Error deleting note');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">My Notes</h2>
        <button 
          onClick={logout} 
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Note form */}
      <form onSubmit={submit} className="bg-white p-6 rounded-lg shadow mb-8 space-y-4">
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
        />
        <button 
          type="submit" 
          className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          {editing ? 'Update Note' : 'Add Note'}
        </button>
      </form>

      {/* Notes list */}
      <ul className="space-y-4">
        {notes.map((note) => (
          <li 
            key={note._id} 
            className="bg-white p-4 border border-gray-200 rounded-lg shadow"
          >
            <h3 className="text-lg font-semibold text-gray-800">{note.title}</h3>
            <p className="text-gray-600 mt-1">{note.description}</p>
            <div className="mt-3 space-x-2">
              <button 
                onClick={() => editNote(note)} 
                className="px-3 py-1 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition"
              >
                Edit
              </button>
              <button 
                onClick={() => deleteNote(note._id)} 
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
