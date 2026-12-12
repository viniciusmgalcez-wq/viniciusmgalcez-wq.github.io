import { motion, useInView } from "framer-motion";

const offsets = {
  up: { y: 28 },
  left: { x: -40 },
  right: { x: 40 },
  zoom: { scale: 0.92 },
};

export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
  as = "div",
  ...rest
}) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export function useRevealInView(ref) {
  return useInView(ref, { once: true, amount: 0.5 });
}
