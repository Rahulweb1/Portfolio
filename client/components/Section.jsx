import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut", staggerChildren: 0.06 } },
};
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } };

export function Section({ id, children, className = "" }) {
  return (
    <motion.section id={id} className={`scroll-mt-28 ${className}`} variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      <motion.div variants={item}>{children}</motion.div>
    </motion.section>
  );
}
