import { motion, type Variants } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { JOBS } from '../data/experience'
import { CV_WORK_PATH } from '../data/content'

const sectionVariant: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: 'easeOut' } },
}

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariant: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Experience() {
  const { t } = useTranslation()

  return (
    <motion.section
      id="experience"
      className="section"
      variants={sectionVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-12%' }}
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="section__meta">
          <span className="section__label">{t('experience.section_label')}</span>
          <span className="section__index" aria-hidden="true">02</span>
        </div>
        <h2 id="experience-heading" className="section__heading">{t('experience.heading')}</h2>

        <motion.ol
          className="experience"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-6%' }}
          aria-label={t('experience.heading')}
        >
          {JOBS.map((job) => (
            <motion.li key={job.id} className="experience__item" variants={itemVariant}>
              <p className="experience__period">{t(`experience.job_${job.id}_period`)}</p>
              <div className="experience__body">
                <h3 className="experience__title">{t(`experience.job_${job.id}_title`)}</h3>
                <p className="experience__org">{t(`experience.job_${job.id}_org`)}</p>
                <ul className="experience__bullets">
                  {Array.from({ length: job.bullets }, (_, i) => (
                    <li key={i}>{t(`experience.job_${job.id}_b${i}`)}</li>
                  ))}
                </ul>
                <ul className="project-card__tags" aria-label={t('experience.tech_label')}>
                  {job.tech.map((tag) => (
                    <li key={tag} className="project-card__tag">{tag}</li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </motion.ol>

        <a
          href={CV_WORK_PATH}
          className="project-card__link experience__cv"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t('experience.download')} — PDF, opens in new tab`}
        >
          <span aria-hidden="true">&#x2193;</span>
          {t('experience.download')}
        </a>
      </div>
    </motion.section>
  )
}
