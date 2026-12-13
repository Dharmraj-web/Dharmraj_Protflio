import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { certifications, education } from '../data/resumeData';

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

export default function EducationSection() {
  return (
    <section id="education" className="scroll-mt-24 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={springTransition}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-300/95">
              // 04. ACADEMIC &amp; CREDENTIALS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Education &amp; Certifications
            </h2>
          </div>

          <div className="liquid-pill rounded-full px-3.5 py-1.5 inline-flex items-center gap-2 self-start sm:self-auto font-mono text-xs text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" />
            <span>{certifications.length} Verified Certifications</span>
          </div>
        </motion.div>

        {/* 12-Column Split: Degree Card + Certifications Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Primary Degree Card */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={springTransition}
            className="lg:col-span-5 liquid-glass liquid-glass-hover rounded-2xl overflow-hidden flex flex-col justify-between bg-[#0A0F1A]/55"
          >
            {/* OS Window Header Strip */}
            <div className="px-5 py-3 border-b border-white/10 bg-slate-900/50 flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-slate-300">
                edu://btech-it
              </span>
              <span className="liquid-pill rounded-full px-2.5 py-0.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-300">
                <Calendar className="w-3 h-3" />
                <span>Class of {education.graduationYear}</span>
              </span>
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="liquid-pill rounded-2xl p-3 w-fit text-cyan-300">
                  <GraduationCap className="w-6 h-6" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                    {education.degree}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {education.institution}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{education.location}</span>
                </span>
                <span className="liquid-pill rounded-full px-3 py-1 text-slate-200">
                  Expected {education.graduationYear}
                </span>
              </div>
            </div>
          </motion.article>

          {/* Verified Certifications Stack */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            {certifications.map((cert, index) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...springTransition, delay: (index + 1) * 0.07 }}
                className="group liquid-glass liquid-glass-hover rounded-2xl p-5 sm:p-6 bg-[#0A0F1A]/55 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="liquid-pill rounded-xl p-2.5 text-cyan-300 shrink-0 group-hover:text-cyan-200 transition-colors">
                    <Award className="w-5 h-5" />
                  </div>

                  <div className="space-y-1 min-w-0">
                    <h3 className="font-display text-base sm:text-lg font-semibold text-slate-100 group-hover:text-white transition-colors">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-xs text-slate-400">
                      Issued by <span className="text-slate-200">{cert.issuer}</span>
                    </p>
                  </div>
                </div>

                <span className="liquid-pill rounded-full px-3 py-1 font-mono text-[11px] text-cyan-300 border-cyan-400/20 self-start sm:self-center shrink-0">
                  {cert.category}
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
