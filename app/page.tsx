import fs from 'fs';
import path from 'path';
import Link from 'next/link';

const dataPath = path.join(process.cwd(), 'data', 'links.json');

async function getData() {
  const data = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(data);
}

export default async function Home() {
  const { profile, links } = await getData();

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-700 shadow-xl">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Name & Bio */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">{profile.name}</h1>
          <p className="text-gray-400">{profile.bio}</p>
        </div>

        {/* Links */}
        <div className="space-y-3">
          {links.map((link: any) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 px-6 bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-xl text-white text-center font-medium hover:bg-gray-700/80 hover:border-gray-600 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Admin Link */}
        <div className="text-center mt-8">
          <Link
            href="/admin"
            className="text-gray-500 text-sm hover:text-gray-400 transition-colors"
          >
            Admin
          </Link>
        </div>
      </div>
    </main>
  );
}
