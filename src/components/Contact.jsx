import { motion } from 'framer-motion'
import { useState } from 'react'

const Contact = ({ data }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage('')

    try {
      const web3Key =
        import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ||
        (typeof data.web3formsAccessKey === 'string' ? data.web3formsAccessKey.trim() : '')

      if (web3Key) {
        const wRes = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `Portfolio inquiry from ${formData.name}`,
            from_name: 'Farheen portfolio',
            name: formData.name,
            email: formData.email,
            message: formData.message
          })
        })
        const wJson = await wRes.json().catch(() => ({}))
        if (!wJson.success) {
          const msg =
            typeof wJson.message === 'string' && wJson.message.trim()
              ? wJson.message
              : 'Request failed'
          throw new Error(msg)
        }
      } else {
        const envKey = import.meta.env.VITE_FORMSUBMIT_KEY?.trim()
        const dataKey = typeof data.formSubmitKey === 'string' ? data.formSubmitKey.trim() : ''
        const endpoint = envKey || dataKey || data.email.trim()
        const pageUrl =
          typeof window !== 'undefined' ? window.location.href : 'https://farheensportfolio.netlify.app/'

        const response = await fetch(`https://formsubmit.co/ajax/${endpoint}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
            _replyto: formData.email,
            _url: pageUrl,
            _subject: `Portfolio inquiry from ${formData.name}`,
            _captcha: 'false'
          })
        })

        const result = await response.json().catch(() => ({}))
        const hasBody = result && Object.keys(result).length > 0
        const ok =
          response.ok &&
          (!hasBody ||
            result.success === true ||
            result.success === 'true')

        if (!ok) {
          const hint =
            typeof result.message === 'string' && result.message.trim()
              ? result.message.trim()
              : ''
          throw new Error(hint || 'Request failed')
        }
      }

      setFormData({ name: '', email: '', message: '' })
      setSubmitMessage('Message sent successfully.')
    } catch (error) {
      const detail = error?.message?.trim()
      setSubmitMessage(
        detail
          ? `Could not send: ${detail}`
          : 'Could not send message right now. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-medium mb-4">
            <span className="text-gradient">{data.title}</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {data.description}
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            onSubmit={handleSubmit}
            className="glass-effect rounded-2xl p-8 shadow-lg"
          >
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </motion.button>
              {submitMessage && (
                <p className="text-sm text-center text-gray-700 dark:text-gray-300">
                  {submitMessage}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
