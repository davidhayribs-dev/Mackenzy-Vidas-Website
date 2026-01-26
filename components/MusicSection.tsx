import React from 'react';
import { Track } from '../types';
import { Play, Pause, Disc } from 'lucide-react';

const tracks: Track[] = [
  { id: '1', title: 'Midnight Static', duration: '3:45', album: 'Void EP' },
  { id: '2', title: 'Neon Ghosts', duration: '4:12', album: 'Void EP' },
  { id: '3', title: 'Analog Heart', duration: '2:58', album: 'Single' },
  { id: '4', title: 'Silence Loud', duration: '5:01', album: 'Void EP' },
];

const MusicSection: React.FC = () => {
  const [playing, setPlaying] = React.useState<string | null>(null);

  const togglePlay = (id: string) => {
    if (playing === id) {
      setPlaying(null);
    } else {
      setPlaying(id);
    }
  };

  return (
    <section className="py-24 px-6 bg-charcoal text-white">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16">
        
        {/* Album Art / Visual */}
        <div className="w-full md:w-1/3 flex justify-center items-start">
          <div className="relative w-64 h-64 md:w-80 md:h-80 bg-black border border-white/10 flex items-center justify-center group">
             <img 
               src="https://picsum.photos/500/500?grayscale&blur=2" 
               alt="Album Cover" 
               className="absolute inset-0 w-full h-full object-cover opacity-60"
             />
             <div className={`w-full h-full border border-white/5 absolute inset-0 rounded-full animate-[spin_10s_linear_infinite] ${playing ? 'opacity-100' : 'opacity-0'}`}></div>
             <Disc size={64} className={`text-white/80 transition-transform duration-1000 ${playing ? 'animate-spin' : ''}`} />
          </div>
        </div>

        {/* Tracklist */}
        <div className="w-full md:w-2/3">
          <h2 className="text-4xl md:text-5xl font-serif mb-2">Sonic Experiments</h2>
          <p className="text-gray-400 mb-12 uppercase tracking-widest text-sm">Listen with headphones</p>

          <div className="space-y-2">
            {tracks.map((track) => (
              <div 
                key={track.id}
                className={`flex items-center justify-between p-4 border-b border-white/5 hover:bg-white/5 transition-colors group ${
                  playing === track.id ? 'bg-white/10' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => togglePlay(track.id)}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                  >
                    {playing === track.id ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
                  </button>
                  <div>
                    <h4 className="font-semibold text-lg">{track.title}</h4>
                    <p className="text-xs text-gray-400 uppercase tracking-wide">{track.album}</p>
                  </div>
                </div>
                <span className="text-sm font-mono text-gray-500">{track.duration}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-12">
            <button className="px-8 py-3 border border-white text-white uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-colors">
              Stream on Spotify
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default MusicSection;