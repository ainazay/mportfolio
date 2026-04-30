import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Skills = ({ data }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section id="skills" className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-medium mb-4">
            <span className="text-gradient">Skills & Expertise</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            A diverse range of creative and technical skills
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-wrap justify-center gap-4"
        >
          {data.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.06, y: -5 }}
              className="group"
            >
              <div className="glass-effect rounded-full w-20 h-20 md:w-24 md:h-24 shadow-lg flex flex-col items-center justify-center p-2.5">
                {skill.iconImage ? (
                  <img
                    src={skill.iconImage}
                    alt={skill.name}
                    className={`object-contain mb-1 ${
                      skill.name === 'Adobe Express'
                        ? 'w-6 h-6 md:w-8 md:h-8'
                        : 'w-7 h-7 md:w-9 md:h-9'
                    }`}
                  />
                ) : (
                  <span className="text-2xl md:text-3xl mb-1">{skill.icon}</span>
                )}
                <h3 className="text-[10px] md:text-xs font-semibold text-gray-800 dark:text-gray-200 text-center leading-tight">
                  {skill.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills


