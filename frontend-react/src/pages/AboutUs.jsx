import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import BgImg from '../assets/hero_wedding.png';

const S3_STATIC = import.meta.env.VITE_STATIC_S3_URL || '';

const STYLES = `
.bg-mandala-pattern {
    background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l.83.83-1.66 1.66-.83-.83.83-.83zM0 54.627l.83.83-1.66 1.66-.83-.83.83-.83zm54.627-54.627l-1.66 1.66-.83-.83 1.66-1.66.83.83zm-54.627 54.627l-1.66 1.66-.83-.83 1.66-1.66.83.83zM15.255 0l.83.83-1.66 1.66-.83-.83.83-.83zm0 54.627l.83.83-1.66 1.66-.83-.83.83-.83zm-15.255-39.372l.83.83-1.66 1.66-.83-.83.83-.83zm54.627 0l.83.83-1.66 1.66-.83-.83.83-.83z' fill='%23ea580c' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
}
.premium-shadow {
    box-shadow: 0 10px 40px -10px rgba(234, 88, 12, 0.15);
}
`;

const AboutUs = () => {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen font-sans text-slate-900 selection:bg-brand-indigo selection:text-white relative">
            <style>{STYLES}</style>

            {/* Elegant backdrop watermark/photo and background color */}
            <div className="absolute inset-0 -z-10 bg-brand-cream pointer-events-none select-none overflow-hidden bg-mandala-pattern">
                <img src={BgImg} alt="" className="w-full h-full object-cover fixed opacity-[0.12]" />
            </div>

            {/* Header */}
            <div className="fixed top-0 left-0 right-0 z-[90] flex items-center px-4 sm:px-6 py-4 bg-brand-cream/95 backdrop-blur-md border-b border-slate-200/50 overflow-hidden shadow-sm">
                {/* Header background photo watermark */}
                <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.08] select-none">
                    <img src={BgImg} alt="" className="w-full h-full object-cover" />
                </div>
                <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-500 hover:text-brand-indigo font-bold text-sm transition-colors relative z-10">
                    <ChevronLeft className="w-5 h-5" /> Back to Home
                </button>
            </div>

            <section className="py-24 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto mt-12">
                {/* Title */}
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-indigo mb-2 block">Meeting Our Visionary Leader</span>
                    <h1 className="text-4xl sm:text-5xl font-black text-slate-900 font-serif mb-6">
                        Mr. Vasudev B. Allagikar
                    </h1>
                    <p className="text-lg text-slate-600 font-medium leading-relaxed">
                        Founder and guiding force behind Vidhilikhit Matrimony. His vision and values laid the foundation of a trusted platform that unites families with faith and tradition.
                    </p>
                </div>

                {/* Info & Journey */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start bg-white p-8 md:p-12 rounded-3xl border border-slate-200 premium-shadow border-t-4 border-t-brand-indigo">
                    <div className="w-full relative">
                        <div className="absolute inset-0 bg-brand-indigo transform translate-x-4 translate-y-4 rounded-3xl -z-10 opacity-20"></div>
                        <img
                            src={S3_STATIC ? `${S3_STATIC}/images/ceo.webp` : '/images/ceo.png'}
                            alt="Mr. Vasudev B. Allagikar"
                            className="rounded-3xl w-full h-auto object-cover border border-slate-200 bg-brand-cream"
                        />
                    </div>

                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-black font-serif text-slate-900 mb-6 border-b border-slate-200 pb-4">The Journey</h2>
                            <div className="space-y-4 text-slate-600 leading-relaxed font-medium">
                                <p>
                                    Founded on 12th January 2017 and registered in Kalaburagi, Karnataka, Vidhilikhit Matrimony began as a humble initiative by Mr. Vasudev B. Allagikar, a devoted father with a noble vision — to create a platform where finding a compatible life partner could be simple, secure, and meaningful.
                                </p>
                                <p>
                                    At Vidhilikhit Matrimony, our mission is to simplify the sacred journey of finding a life partner through a trusted, privacy-focused, and user-friendly platform. We understand that marriage is one of life's most important decisions, and we strive to help individuals connect based on values, compatibility, and mutual respect.
                                </p>
                            </div>
                        </div>

                        <div className="bg-brand-cream p-6 rounded-2xl border-l-4 border-brand-indigo">
                            <p className="text-sm font-black uppercase tracking-wider text-slate-400 mb-2">Quote</p>
                            <p className="italic text-slate-900 font-serif text-lg leading-relaxed">
                                "Uniting families with faith and tradition, laying the foundation of a trusted platform."
                            </p>
                        </div>
                    </div>
                </div>

                {/* Sons Section */}
                <div className="mt-20">
                    <div className="text-center mb-12 max-w-3xl mx-auto">
                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif mb-6">Continuing the Legacy</h2>
                        <p className="text-lg text-slate-600 font-medium leading-relaxed">
                            Today, his two sons proudly continue this legacy, blending tradition, technology, and trust to serve families across India.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Son 1: Ankit */}
                        <div className="bg-white p-6 rounded-3xl border border-slate-200 premium-shadow border-t-4 border-t-brand-rose text-center">
                            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-brand-cream">
                                <img
                                    src={S3_STATIC ? `${S3_STATIC}/images/md.webp` : '/images/md.png'}
                                    alt="Mr. Ankit Allagikar"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h4 className="font-black font-serif text-2xl text-slate-900 mb-1">Mr. Ankit Allagikar</h4>
                            <p className="text-xs uppercase tracking-widest font-black text-brand-rose mb-4">Managing Director</p>
                            <p className="text-slate-600 font-medium text-sm leading-relaxed">
                                Managing Director who upholds the legacy with dedication and sincerity. He ensures that every family's journey towards finding a life partner is smooth, respectful, and meaningful.
                            </p>
                        </div>

                        {/* Son 2: Ajeet */}
                        <div className="bg-white p-6 rounded-3xl border border-slate-200 premium-shadow border-t-4 border-t-brand-teal text-center">
                            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-brand-cream">
                                <img
                                    src={S3_STATIC ? `${S3_STATIC}/images/td.webp` : '/images/td.png'}
                                    alt="Mr. Ajeet Allagikar"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h4 className="font-black font-serif text-2xl text-slate-900 mb-1">Mr. Ajeet Allagikar</h4>
                            <p className="text-xs uppercase tracking-widest font-black text-brand-teal mb-4">Technical Director</p>
                            <p className="text-slate-600 font-medium text-sm leading-relaxed">
                                Technical Director with a passion for innovation and respect for cultural values. He brings modern technology together with tradition to enhance the matchmaking experience.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Mission Text */}
                <div className="mt-20 bg-slate-900 text-white p-12 rounded-3xl text-center relative overflow-hidden premium-shadow border-t-4 border-t-brand-indigo">
                    <div className="absolute inset-0 opacity-10 bg-mandala-pattern invert"></div>
                    <div className="relative z-10 max-w-4xl mx-auto space-y-6 text-gray-300 leading-relaxed font-medium">
                        <p>
                            Every profile on our platform undergoes careful verification to ensure authenticity, transparency, and safety. With a thoughtful balance of modern matchmaking technology and a personalized human approach, we help every member search for their perfect match with confidence and peace of mind.
                        </p>
                        <p>
                            Originally established to serve the Brahmin community, Vidhilikhit Matrimony has now expanded its trusted services to the Lingayat community, recognizing the shared importance of tradition, culture, and family values.
                        </p>
                        <p>
                            While our primary focus remains on fresh marriages, we also extend our services to divorcees, widows, and widowers, offering them a respectful and dignified space to rediscover companionship.
                        </p>
                        <div className="pt-8 border-t border-white/20 mt-8">
                            <h2 className="text-3xl font-black font-serif text-white mb-2">Join VidhiLikhit</h2>
                            <p className="text-brand-teal uppercase tracking-widest text-sm font-black">A bright ray of hope for every heart seeking a true connection.</p>
                        </div>
                    </div>
                </div>

                {/* Video Message Section */}
                <div className="mt-20">
                    <div className="text-center mb-12 max-w-3xl mx-auto">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-indigo mb-2 block">Premium Matchmaking</span>
                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif mb-6">Our Commitment to Families</h2>
                        <p className="text-lg text-slate-600 font-medium leading-relaxed">
                            Watch our founder share his vision and commitment to bringing families together.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto bg-white p-4 rounded-3xl border border-slate-200 premium-shadow">
                        <div className="relative bg-slate-900 rounded-2xl overflow-hidden aspect-video">
                            <iframe
                                src="https://www.youtube.com/embed/79hnfkNtdTE"
                                title="A Message from Vasudev"
                                className="w-full h-full"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>

            </section>
        </div>
    );
};

export default AboutUs;
