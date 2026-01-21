'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, Link as LinkIcon, Loader2, Play, CheckCircle, XCircle, Share2, Menu } from 'lucide-react';
import {
  TwitterShareButton,
  WhatsappShareButton,
  FacebookShareButton,
  TelegramShareButton,
  LinkedinShareButton,
  TwitterIcon,
  WhatsappIcon,
  FacebookIcon,
  TelegramIcon,
  LinkedinIcon,
} from 'react-share';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [videoData, setVideoData] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setVideoData(null);

    try {
      const res = await fetch(`/api/resolve?url=${encodeURIComponent(url)}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to fetch video');
      }

      if (!data.tweet?.media?.videos?.length && !data.tweet?.media?.photos?.length) {
        throw new Error('No media found in this tweet');
      }

      setVideoData(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const downloadMedia = async (mediaUrl: string, type: 'video' | 'photo') => {
    const ext = type === 'video' ? 'mp4' : 'jpg';
    const filename = `x-${type}-${Date.now()}.${ext}`;
    const proxyUrl = `/api/proxy?url=${encodeURIComponent(mediaUrl)}&filename=${filename}`;

    const a = document.createElement('a');
    a.href = proxyUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-[#1D9BF0]/30">

      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#1D9BF0]/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#1D9BF0]/10 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <nav className="absolute top-0 left-0 right-0 p-6 z-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="X Downloader Logo" className="w-10 h-10 rounded-lg shadow-lg shadow-[#1D9BF0]/20" />
          <span className="font-bold text-xl tracking-tight hidden sm:block">X Downloader</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-6 text-sm font-medium text-neutral-400">
            <a href="#how-it-works" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
          <a
            href="http://tikclipper.pages.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-neutral-400 hover:text-white transition-colors flex items-center gap-2"
          >
            TikTok Downloader <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </nav>

      <main className="relative z-10 container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="flex justify-center mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="p-3 bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl relative"
            >
              <div className="absolute inset-0 bg-[#1D9BF0]/20 blur-2xl rounded-full" />
              <img src="/logo.png" alt="X Downloader" className="w-20 h-20 md:w-24 md:h-24 relative z-10" />
            </motion.div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-white">
            X Downloader
          </h1>
          <p className="text-xl text-neutral-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            The most premium way to download videos and photos from X (formerly Twitter).
            Fast, free, and beautiful.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="w-full max-w-2xl"
        >
          <form onSubmit={handleSubmit} className="relative group">
            <div className="absolute -inset-1 bg-[#1D9BF0] rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
            <div className="relative flex items-center bg-neutral-900 border border-neutral-800 rounded-2xl p-2 shadow-2xl">
              <div className="pl-4 text-neutral-500">
                <LinkIcon className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste X / Twitter URL here..."
                className="flex-1 bg-transparent border-none text-white placeholder-neutral-500 focus:ring-0 px-4 py-3 text-lg outline-none"
              />
              <button
                type="submit"
                disabled={loading || !url}
                className="bg-[#1D9BF0] hover:bg-[#1A8CD8] text-white px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Download <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-8 bg-red-500/10 border border-red-500/20 text-red-400 px-6 py-4 rounded-xl flex items-center gap-3"
            >
              <XCircle className="w-5 h-5" />
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {videoData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-12 w-full max-w-5xl"
            >
              <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Media Preview Section */}
                  <div className="relative bg-black group flex items-center justify-center min-h-[300px]">
                    {videoData.tweet.media.videos?.[0] ? (
                      <>
                        <img
                          src={videoData.tweet.media.videos[0].thumbnail_url}
                          alt="Video thumbnail"
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity absolute inset-0"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer">
                            <Play className="w-6 h-6 text-white fill-white ml-1" />
                          </div>
                        </div>
                      </>
                    ) : videoData.tweet.media.photos?.[0] ? (
                      <img
                        src={videoData.tweet.media.photos[0].url}
                        alt="Photo"
                        className="w-full h-full object-cover"
                      />
                    ) : null}
                  </div>

                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <img
                        src={videoData.tweet.author.avatar_url}
                        alt={videoData.tweet.author.name}
                        className="w-10 h-10 rounded-full border border-neutral-700"
                      />
                      <div>
                        <h3 className="font-bold text-white leading-tight">{videoData.tweet.author.name}</h3>
                        <p className="text-sm text-neutral-400">@{videoData.tweet.author.screen_name}</p>
                      </div>
                    </div>
                    <p className="text-neutral-300 mb-8 line-clamp-3">
                      {videoData.tweet.text}
                    </p>

                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                      {videoData.tweet.media.videos?.map((vid: any, idx: number) => (
                        <button
                          key={`vid-${idx}`}
                          onClick={() => downloadMedia(vid.url, 'video')}
                          className="w-full bg-white text-black hover:bg-neutral-200 px-6 py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                        >
                          <Download className="w-5 h-5" />
                          Download Video {videoData.tweet.media.videos.length > 1 ? idx + 1 : ''}
                        </button>
                      ))}
                      {videoData.tweet.media.photos?.map((photo: any, idx: number) => (
                        <button
                          key={`photo-${idx}`}
                          onClick={() => downloadMedia(photo.url, 'photo')}
                          className="w-full bg-neutral-800 text-white hover:bg-neutral-700 px-6 py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 border border-neutral-700"
                        >
                          <Download className="w-5 h-5" />
                          Download Photo {videoData.tweet.media.photos.length > 1 ? idx + 1 : ''}
                        </button>
                      ))}
                      <div className="mt-8 pt-6 border-t border-neutral-800">
                        <p className="text-sm text-neutral-500 mb-4 font-medium flex items-center gap-2">
                          <Share2 className="w-4 h-4" /> Share with friends
                        </p>
                        <div className="flex gap-4">
                          <TwitterShareButton url="https://xdownloader.app" title="Download Twitter videos in HD for free! 🚀">
                            <TwitterIcon size={40} round />
                          </TwitterShareButton>
                          <WhatsappShareButton url="https://xdownloader.app" title="Check out this free Twitter Video Downloader!">
                            <WhatsappIcon size={40} round />
                          </WhatsappShareButton>
                          <FacebookShareButton url="https://xdownloader.app" hashtag="#xdownloader">
                            <FacebookIcon size={40} round />
                          </FacebookShareButton>
                          <TelegramShareButton url="https://xdownloader.app" title="Best Twitter Video Downloader">
                            <TelegramIcon size={40} round />
                          </TelegramShareButton>
                          <LinkedinShareButton url="https://xdownloader.app" title="Twitter Video Downloader" summary="Download X/Twitter videos easily." source="X Downloader">
                            <LinkedinIcon size={40} round />
                          </LinkedinShareButton>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative z-10 py-24 bg-neutral-900/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#1D9BF0]">
              How to Download Twitter Videos?
            </h2>
            <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
              Download X (Twitter) videos in MP4 and photos in HD Quality in 3 simple steps.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Copy Link",
                description: "Find the tweet you want to download and copy the link from the address bar or share menu.",
                icon: <LinkIcon className="w-8 h-8 text-[#1D9BF0]" />
              },
              {
                title: "Paste URL",
                description: "Paste the copied link into the input field above to start the Twitter video download.",
                icon: <ArrowRight className="w-8 h-8 text-[#1D9BF0]" />
              },
              {
                title: "Download MP4/Photo",
                description: "Click the download button to save the video in MP4 or photo in high resolution.",
                icon: <Download className="w-8 h-8 text-[#1D9BF0]" />
              }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.5 }}
                className="bg-neutral-900/50 backdrop-blur border border-neutral-800 p-8 rounded-3xl hover:bg-neutral-800/50 transition duration-300"
              >
                <div className="bg-neutral-800 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative z-10 py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-neutral-400">
              Everything you need to know about X Downloader.
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: "How to download videos from private accounts?",
                a: "We prioritize user privacy and comply with all regulations. Therefore, we do not support downloading content from private Twitter/X accounts. Please ensure the account is public."
              },
              {
                q: "Can I use X Downloader on iPhone & Android?",
                a: "Yes! Our downloader is a web-based tool that works perfectly on any device with a browser, including iOS (iPhone/iPad), Android, Windows, macOS, and Linux."
              },
              {
                q: "Is there a limit on how many videos I can download?",
                a: "Absolutely not. You can download as many videos, GIFs, and photos as you like. Our service is completely free and unlimited."
              },
              {
                q: "Where are files saved on my device?",
                a: "Files are typically saved to your device's default 'Downloads' folder. On mobile, you can find them in your Files app or Gallery depending on your settings."
              }
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 md:p-8"
              >
                <h3 className="text-xl font-bold mb-3 text-[#1D9BF0]">{faq.q}</h3>
                <p className="text-neutral-400 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Footer Text */}
      <section className="relative z-10 py-12 border-t border-neutral-900 bg-neutral-950 text-neutral-500 text-sm">
        <div className="container mx-auto px-4 text-center space-y-4">
          <p>
            X Downloader (formerly Twitter Video Downloader) is an online tool to download videos, GIFs, and photos from X.com.
            Our tool is designed to be fast, easy to use, and reliable.
          </p>
          <p>
            We are not affiliated with X Corp or Twitter. This tool is for educational and personal use only.
            Please respect the copyright of the content owners.
          </p>
        </div>
      </section>

      <footer className="relative z-10 border-t border-neutral-900/50 py-8 text-center text-neutral-600 text-sm">
        <p>© {new Date().getFullYear()} X Downloader. Built for excellence.</p>
      </footer>
    </div>
  );
}
