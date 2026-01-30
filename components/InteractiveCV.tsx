
import React from 'react';
import { ExternalLink, Award, MapPin, Calendar, Smartphone, Globe, Mail } from 'lucide-react';

const InteractiveCV: React.FC = () => {
    return (
        <div className="w-full bg-gray-50 text-black font-sans selection:bg-black selection:text-white">
            {/* Container for the "Document" */}
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0 lg:divide-x divide-black/10 shadow-2xl overflow-hidden my-12 bg-white">

                {/* PAGE 1: ARTIST PROFILE & FOUNDATION */}
                <div className="p-6 md:p-12 lg:p-24 space-y-12 md:space-y-16 relative overflow-hidden group">
                    {/* Watermark/Background Decoration */}
                    <div className="absolute top-0 left-0 w-full h-2 bg-black"></div>
                    <div className="absolute top-10 right-10 opacity-5 text-9xl font-serif select-none pointer-events-none">01</div>

                    {/* Header */}
                    <div className="text-center space-y-6">
                        <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tighter">MACKENZY VIDA</h1>
                        <div className="flex flex-col items-center gap-2">
                            <p className="text-sm uppercase tracking-[0.3em] font-bold">Visual Artist & Printmaker</p>
                            <a href="https://www.mackenzyvida.com/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-black transition-colors border-b border-transparent hover:border-black text-sm">
                                mackenzyvida.com
                            </a>
                        </div>
                    </div>

                    {/* Affiliations */}
                    <div className="bg-gray-50 p-8 border-l-2 border-black">
                        <p className="text-sm leading-relaxed text-gray-600">
                            <span className="font-bold text-black uppercase tracking-wider text-xs block mb-2">Professional Affiliations</span>
                            Current board member of <span className="text-black font-medium">SK Printmakers</span>, member of <span className="text-black font-medium">SaskQueer</span> & <span className="text-black font-medium">Fierté d'Entreprendre du Canada</span>.
                        </p>
                    </div>

                    {/* Sections */}
                    <div className="space-y-12">
                        {/* Education & Residencies */}
                        <section>
                            <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                                <span className="w-8 h-[1px] bg-black"></span>
                                Education & Residencies
                            </h3>
                            <div className="space-y-8 pl-11 border-l border-black/5 ml-4">
                                <div className="relative">
                                    <span className="absolute -left-12 top-1 text-xs font-mono text-gray-400">2025</span>
                                    <h4 className="font-bold">Artist Residency, Silver Sun Foundation</h4>
                                    <p className="text-sm text-gray-500 mb-1">Woodstock, NY</p>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        One-week residency including a drop-in session at the <a href="https://www.printshop.org/" target="_blank" className="underline hover:text-gray-900">Lower East Side Printshop NYC</a>.
                                    </p>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-12 top-1 text-xs font-mono text-gray-400">2024</span>
                                    <h4 className="font-bold">Artist Residency, Printmaking Barcelona</h4>
                                    <p className="text-sm text-gray-500 mb-1">Barcelona, Spain</p>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        Studied traditional printing techniques under master engraver <a href="https://www.printmakingbarcelona.com/" target="_blank" className="underline hover:text-gray-900">Ignasi Aguirre Ruiz</a>.
                                    </p>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-12 top-1 text-xs font-mono text-gray-400">2021</span>
                                    <h4 className="font-bold">Bachelor of Arts in Visual Arts, University of Regina</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed mt-1">
                                        Minor in Creative Technologies; graduated with distinction.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Solo Exhibitions */}
                        <section>
                            <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                                <span className="w-8 h-[1px] bg-black"></span>
                                Solo Exhibitions
                            </h3>
                            <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-6 pl-11 ml-4">* Indicates paid artist fee</p>
                            <div className="space-y-8 pl-11 border-l border-black/5 ml-4">
                                <div className="relative group/item">
                                    <span className="absolute -left-12 top-1 text-xs font-mono text-gray-400">2026</span>
                                    <h4 className="font-bold group-hover/item:text-blue-600 transition-colors">*Remember to try again / N'oubliez pas d'essayer à nouveau</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed mt-1">
                                        Upcoming exhibition at the <a href="https://governmenthousesk.ca/qeii-art-gallery" target="_blank" className="underline hover:text-black">QEII Gallery, Government House</a>, Regina, SK.
                                    </p>
                                </div>
                                <div className="relative group/item">
                                    <span className="absolute -left-12 top-1 text-xs font-mono text-gray-400">2018</span>
                                    <h4 className="font-bold group-hover/item:text-blue-600 transition-colors">*Confessions (by C. Chang adapted by M. Vida)</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed mt-1">
                                        Exhibited at the <a href="https://ursu.ca/services/fifth-parallel-art-gallery/" target="_blank" className="underline hover:text-black">Fifth Parallel Art Gallery</a>, Regina, SK.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Grants & Awards */}
                        <section>
                            <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                                <span className="w-8 h-[1px] bg-black"></span>
                                Grants & Awards
                            </h3>
                            <div className="space-y-6 pl-11 border-l border-black/5 ml-4">
                                <div className="relative">
                                    <span className="absolute -left-12 top-1 text-xs font-mono text-gray-400">2025</span>
                                    <h4 className="font-bold">Sask Arts Development Grant</h4>
                                    <p className="text-sm text-gray-600">Recipient of the <a href="https://sk-arts.ca/" target="_blank" className="underline">Sask Arts</a> grant for artists in communities.</p>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-12 top-1 text-xs font-mono text-gray-400">2025</span>
                                    <h4 className="font-bold">Le Programme d’aide aux artistes</h4>
                                    <p className="text-sm text-gray-600">Awarded by the <a href="https://conseilculturelfransaskois.ca/" target="_blank" className="underline">Conseil culturel fransaskois</a>.</p>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-12 top-1 text-xs font-mono text-gray-400">2020</span>
                                    <h4 className="font-bold">May Estella Rae Husband Award</h4>
                                    <p className="text-sm text-gray-600">Scholarship for the highest average in the printmaking class.</p>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>

                {/* PAGE 2: EXHIBITIONS & MEDIA */}
                <div className="p-6 md:p-12 lg:p-24 space-y-12 md:space-y-16 relative bg-gray-50/50">
                    <div className="absolute top-0 right-0 w-full h-2 bg-black lg:hidden"></div>
                    <div className="absolute top-10 right-10 opacity-5 text-9xl font-serif select-none pointer-events-none">02</div>

                    <div className="space-y-12 pt-8">
                        {/* Selected Group Exhibitions */}
                        <section>
                            <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                                <span className="w-8 h-[1px] bg-black"></span>
                                Selected Group Exhibitions
                            </h3>
                            <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-6 pl-11 ml-4">* Indicates paid artist fee</p>
                            <div className="grid grid-cols-1 gap-8 pl-11 border-l border-black/5 ml-4">
                                {[
                                    { year: '2025', title: '*Overlap', desc: <>With <a href="https://www.saskprintmakers.ca/" className="underline">SK Printmakers</a> at Station Arts Centre & Chapel Gallery.</> },
                                    { year: '2025', title: "*Soirée d'Art", desc: <>Exposition d'art émergent fransaskois at <a href="https://lacite.uregina.ca/" className="underline">La Cité</a>.</> },
                                    { year: '2024', title: '*Echoes from the Land', desc: <>Exhibition at <a href="https://www.reginalibrary.ca/dunlop-art-gallery" className="underline">Dunlop Art Gallery</a> via McMaster University.</> },
                                    { year: '2024', title: 'STUFF of Printmaking', desc: <>Group show at the <a href="https://www.artgalleryofregina.ca/" className="underline">Art Gallery of Regina</a>.</> },
                                    { year: '2023', title: '*FROST Festival', desc: 'Artist talk and outdoor exhibition, Regina, SK.' },
                                    { year: '2022', title: 'Flatgrafika', desc: <>Part of the 2nd <a href="https://www.saskprintmakers.ca/symposium" className="underline">Saskatchewan Printmaking Symposium</a>.</> },
                                ].map((item, i) => (
                                    <div key={i} className="relative group/ex">
                                        <span className="absolute -left-12 top-1 text-xs font-mono text-gray-400">{item.year}</span>
                                        <h4 className="font-bold group-hover/ex:translate-x-1 transition-transform">{item.title}</h4>
                                        <p className="text-sm text-gray-600 leading-relaxed mt-1">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Selected Press */}
                        <section>
                            <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                                <span className="w-8 h-[1px] bg-black"></span>
                                Selected Press & Media
                            </h3>
                            <div className="space-y-8 pl-11 border-l border-black/5 ml-4">
                                <div className="relative">
                                    <span className="absolute -left-12 top-1 text-xs font-mono text-gray-400">2025</span>
                                    <h4 className="font-bold mb-2">Soirée d'Art Feature</h4>
                                    <a href="https://conseilculturelfransaskois.ca/mackenzy-vida-artiste-visuelle-multidisciplinaire-fransaskoise-saskatchewan/" target="_blank" className="flex items-center gap-2 text-sm text-blue-600 hover:underline">
                                        <ExternalLink size={12} /> "L'art fransaskois brille le temps d'une soirée"
                                    </a>
                                </div>

                                <div className="relative">
                                    <span className="absolute -left-12 top-1 text-xs font-mono text-gray-400">2024</span>
                                    <h4 className="font-bold mb-2">Zenon Park Mural</h4>
                                    <div className="space-y-2">
                                        <a href="https://webouest.ca/" target="_blank" className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                                            <span className="uppercase text-[10px] font-bold tracking-wider bg-black text-white px-2 py-0.5 rounded-full">Watch</span> WebQuest Video (en français)
                                        </a>
                                        <a href="https://ici.radio-canada.ca/saskatchewan" target="_blank" className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                                            <span className="uppercase text-[10px] font-bold tracking-wider bg-gray-200 text-black px-2 py-0.5 rounded-full">Read</span> Radio Canada Article
                                        </a>
                                    </div>
                                </div>

                                <div className="relative">
                                    <span className="absolute -left-12 top-1 text-xs font-mono text-gray-400">2023</span>
                                    <h4 className="font-bold mb-2">Cathedral Village Arts Festival Mural</h4>
                                    <div className="space-y-2">
                                        <a href="https://www.cbc.ca/listen/live-radio/1-66-the-morning-edition-sask" target="_blank" className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                                            <span className="uppercase text-[10px] font-bold tracking-wider bg-black text-white px-2 py-0.5 rounded-full">Listen</span> CBC Morning Interview
                                        </a>
                                        <a href="https://www.cjme.com/2024/05/26/new-mural-in-cathedral-honours-teen-and-loved-ones/" target="_blank" className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                                            <span className="uppercase text-[10px] font-bold tracking-wider bg-gray-200 text-black px-2 py-0.5 rounded-full">Read</span> CJME News Article
                                        </a>
                                    </div>
                                </div>

                                <div className="relative">
                                    <span className="absolute -left-12 top-1 text-xs font-mono text-gray-400">2022</span>
                                    <h4 className="font-bold mb-2">Artist Features</h4>
                                    <div className="space-y-2">
                                        <a href="https://ici.radio-canada.ca/espaces-autochtones" target="_blank" className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                                            <ExternalLink size={12} /> Eco-Printing at Batoche (WebOuest)
                                        </a>
                                        <a href="https://ici.radio-canada.ca/saskatchewan" target="_blank" className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                                            <ExternalLink size={12} /> CBC Artist Highlight (en français)
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>

            </div>

            {/* Footer / Print Action */}
            <div className="text-center pb-12">
                <a
                    href="/files/MVida - CV 2025 (2) (1).pdf"
                    download="MackenzyVida_CV_2025.pdf"
                    className="inline-block uppercase text-xs tracking-[0.3em] font-bold hover:bg-black hover:text-white border border-black px-8 py-4 transition-all"
                >
                    Download / Print CV
                </a>
            </div>
        </div>
    );
};

export default InteractiveCV;
