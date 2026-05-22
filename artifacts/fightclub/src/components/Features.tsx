import { motion } from 'framer-motion';
import gymImg from '@assets/Mask_group_1779437333347.png';
import iconManage from '@assets/Mask_group_(2)_1779442281269.png';
import iconPayments from '@assets/Mask_group_(3)_1779442281269.png';
import iconChat from '@assets/Mask_group_(4)_1779442281269.png';

const marqueeItems = [
  'Fitness', 'Fightclub', 'Boxing', 'MMA', 'Coach', 'Health', 'Fitness', 'Fightclub', 'Boxing', 'MMA', 'Coach', 'Health',
];

const features = [
  {
    icon: iconManage,
    title: 'MANAGE',
    description: 'Keep a clear view of your athletes and their status.',
  },
  {
    icon: iconPayments,
    title: 'PAYMENTS',
    description: 'Track dues and send reminders without chasing them down.',
  },
  {
    icon: iconChat,
    title: 'TEAM CHAT',
    description: 'Communicate with your athletes in one place.',
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-black overflow-hidden">

      {/* Scrolling Marquee Bar */}
      <div className="relative flex overflow-hidden border-y border-white/10 py-3 bg-black">
        <div className="marquee-track flex gap-0 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 px-4 text-sm font-bold uppercase tracking-widest">
              <span className="text-primary font-bebas text-xl">*</span>
              <span
                className={
                  item === 'Fightclub'
                    ? 'text-primary font-bebas text-xl'
                    : 'text-white/60 font-bebas text-xl'
                }
              >
                {item}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Main content: photo left, features right */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left: Gym Photo */}
        <motion.div
          className="relative rounded-xl overflow-hidden"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          data-testid="img-gym"
        >
          <img
            src={gymImg}
            alt="Fighter in boxing gym"
            className="w-full h-full object-cover max-h-[520px] rounded-xl"
          />
          {/* subtle dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-xl" />
        </motion.div>

        {/* Right: Content */}
        <motion.div
          className="flex flex-col justify-center"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Label */}
          <span
            className="text-primary text-xs font-bold tracking-widest uppercase mb-4"
            data-testid="label-section"
          >
            HOW FIGHTSTABLE WORKS
          </span>

          {/* Headline */}
          <h2
            className="font-bebas text-4xl md:text-5xl lg:text-6xl text-white leading-[0.95] uppercase mb-4"
            data-testid="heading-features"
          >
            MEMBERS, PAYMENTS,<br />
            COMMUNICATION,<br />
            ALL IN ONE PLACE.
          </h2>

          {/* Description */}
          <p className="text-gray-400 text-sm mb-10 max-w-sm leading-relaxed" data-testid="text-features-desc">
            Manage your members, track dues, and stay connected with your club.
          </p>

          {/* Feature cards */}
          <div className="flex flex-col gap-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="flex items-start gap-5 bg-[#1a0505] border border-primary/20 rounded-lg px-5 py-4 hover:border-primary/50 transition-colors group"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                data-testid={`card-feature-${i}`}
              >
                {/* Icon box */}
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <img src={feature.icon} alt={feature.title} className="w-7 h-7 object-contain" />
                </div>
                <div>
                  <p className="font-bebas text-lg tracking-wider text-white mb-0.5">{feature.title}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
