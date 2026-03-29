'use client';

import { useState, useEffect } from 'react';

interface Link {
  id: string;
  name: string;
  url: string;
}

interface Profile {
  name: string;
  bio: string;
  avatar: string;
}

export default function Admin() {
  const [profile, setProfile] = useState<Profile>({ name: '', bio: '', avatar: '' });
  const [links, setLinks] = useState<Link[]>([]);
  const [newLink, setNewLink] = useState({ name: '', url: '' });
  const [editLink, setEditLink] = useState<Link | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/links')
      .then(res => res.json())
      .then(data => {
        setProfile(data.profile);
        setLinks(data.links);
      });
  }, []);

  const saveProfile = async () => {
    await fetch('/api/links', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'updateProfile', profile }),
    });
    setMessage('Profile saved!');
    setTimeout(() => setMessage(''), 2000);
  };

  const addLink = async () => {
    if (!newLink.name || !newLink.url) return;
    const res = await fetch('/api/links', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'addLink', link: newLink }),
    });
    const data = await res.json();
    setLinks(data.links);
    setNewLink({ name: '', url: '' });
    setMessage('Link added!');
    setTimeout(() => setMessage(''), 2000);
  };

  const updateLink = async () => {
    if (!editLink) return;
    const res = await fetch('/api/links', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'updateLink', link: editLink }),
    });
    const data = await res.json();
    setLinks(data.links);
    setEditLink(null);
    setMessage('Link updated!');
    setTimeout(() => setMessage(''), 2000);
  };

  const deleteLink = async (id: string) => {
    const res = await fetch('/api/links', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'deleteLink', id }),
    });
    const data = await res.json();
    setLinks(data.links);
    setMessage('Link deleted!');
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <main className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">LinkBio Admin</h1>
          <a href="/" className="text-gray-400 hover:text-white">← Back to page</a>
        </div>

        {message && (
          <div className="mb-4 p-3 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400 text-center">
            {message}
          </div>
        )}

        {/* Profile Section */}
        <section className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4">Profile</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={e => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Bio</label>
              <input
                type="text"
                value={profile.bio}
                onChange={e => setProfile({ ...profile, bio: e.target.value })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Avatar URL</label>
              <input
                type="text"
                value={profile.avatar}
                onChange={e => setProfile({ ...profile, avatar: e.target.value })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <button
              onClick={saveProfile}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Save Profile
            </button>
          </div>
        </section>

        {/* Add Link Section */}
        <section className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4">Add New Link</h2>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Link name"
              value={newLink.name}
              onChange={e => setNewLink({ ...newLink, name: e.target.value })}
              className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            />
            <input
              type="url"
              placeholder="https://..."
              value={newLink.url}
              onChange={e => setNewLink({ ...newLink, url: e.target.value })}
              className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={addLink}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              Add
            </button>
          </div>
        </section>

        {/* Edit Link Modal */}
        {editLink && (
          <section className="bg-gray-800 rounded-xl p-6 mb-6 border border-blue-500">
            <h2 className="text-lg font-semibold text-white mb-4">Edit Link</h2>
            <div className="flex gap-3">
              <input
                type="text"
                value={editLink.name}
                onChange={e => setEditLink({ ...editLink, name: e.target.value })}
                className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
              <input
                type="url"
                value={editLink.url}
                onChange={e => setEditLink({ ...editLink, url: e.target.value })}
                className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={updateLink}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Save
              </button>
              <button
                onClick={() => setEditLink(null)}
                className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </section>
        )}

        {/* Links List */}
        <section className="bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Links ({links.length})</h2>
          {links.length === 0 ? (
            <p className="text-gray-400">No links yet. Add one above!</p>
          ) : (
            <div className="space-y-2">
              {links.map(link => (
                <div key={link.id} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">{link.name}</p>
                    <p className="text-gray-400 text-sm truncate">{link.url}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => setEditLink(link)}
                      className="px-3 py-1 bg-gray-600 hover:bg-gray-500 text-white text-sm rounded transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteLink(link.id)}
                      className="px-3 py-1 bg-red-600/80 hover:bg-red-600 text-white text-sm rounded transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
