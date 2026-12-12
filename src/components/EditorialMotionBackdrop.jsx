import { motion } from 'framer-motion';

export default function EditorialMotionBackdrop({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Morphing Organic Jewel-Tone Background Blobs (#E11D74, #14B8A6, #F59E0B at 15% opacity) */}
      <motion.svg
        viewBox="0 0 600 600"
        animate={{
          scale: [1, 1.08, 0.96, 1],
          rotate: [0, 12, -8, 0],
          x: [0, 18, -12, 0],
          y: [0, -14, 10, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 -left-24 h-[460px] w-[460px] opacity-15"
      >
        <motion.path
          animate={{
            d: [
              'M452,320Q420,420,318,452Q216,484,138,412Q60,340,94,226Q128,112,242,88Q356,64,420,142Q484,220,452,320Z',
              'M438,312Q398,432,292,460Q186,488,114,398Q42,308,96,204Q150,100,262,88Q374,76,430,134Q486,192,438,312Z',
              'M452,320Q420,420,318,452Q216,484,138,412Q60,340,94,226Q128,112,242,88Q356,64,420,142Q484,220,452,320Z',
            ],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          fill="#E11D74"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 600 600"
        animate={{
          scale: [1.04, 0.95, 1.08, 1.04],
          rotate: [0, -14, 8, 0],
          x: [0, -18, 12, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[-120px] bottom-[-140px] h-[500px] w-[500px] opacity-15"
      >
        <motion.path
          animate={{
            d: [
              'M444,316Q396,432,282,448Q168,464,108,368Q48,272,110,174Q172,76,288,82Q404,88,448,144Q492,200,444,316Z',
              'M460,308Q412,418,296,458Q180,498,116,388Q52,278,120,178Q188,78,300,90Q412,102,456,150Q500,198,460,308Z',
              'M444,316Q396,432,282,448Q168,464,108,368Q48,272,110,174Q172,76,288,82Q404,88,448,144Q492,200,444,316Z',
            ],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          fill="#14B8A6"
        />
      </motion.svg>

      {/* Draw-On Vector Mountain Contour & Compass Trail Line Art */}
      <svg
        viewBox="0 0 1200 220"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-6 h-44 w-full opacity-35"
      >
        <motion.path
          d="M0,170 Q150,120 260,150 L370,74 L470,138 L610,48 L740,145 Q880,100 1010,132 L1110,72 L1200,136"
          fill="none"
          stroke="#F59E0B"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 2.1, ease: 'easeInOut' }}
        />
        <motion.path
          d="M0,196 Q240,156 480,186 T960,164 T1200,184"
          fill="none"
          stroke="#10B981"
          strokeOpacity="0.32"
          strokeWidth="1"
          strokeDasharray="6 6"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 2.4, delay: 0.3, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
}
