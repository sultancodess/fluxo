import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Services from '../components/sections/Services'
import ContactPreview from '../components/sections/ContactPreview'

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Fluxo — Creative Agency & Design Studio</title>
        <meta name="description" content="Fluxo builds modern websites and brands with a focus on motion, UX, and measurable results." />
      </Helmet>
      
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Hero />
        <About />
        <Services />
        <ContactPreview />
      </motion.main>
    </>
  )
}

export default Home