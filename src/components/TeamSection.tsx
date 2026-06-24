import { motion } from 'framer-motion'
import { Calendar } from 'lucide-react'
import { SETMORE_LINK } from '@/data/setmore'
import { staggerContainer, fadeInUp } from '@/utils/animations'

export default function TeamSection() {
  return (
    <section
      id="equipo-colaborador"
      className="py-20 bg-white"
      aria-labelledby="team-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <motion.h2
            id="team-heading"
            variants={fadeInUp}
            className="text-3xl sm:text-4xl font-heading font-bold text-brand-dark mb-4"
          >
            👥 EQUIPO COLABORADOR
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-gray-600 max-w-2xl mx-auto text-lg">
            Expertos especializados para proyectos complejos que requieren profundidad técnica y personalización total
          </motion.p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          
          {/* Ingeniero Informático */}
          <motion.div
            variants={fadeInUp}
            className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100"
          >
            <div className="text-5xl mb-4">👨‍💻</div>
            <h3 className="text-xl font-bold text-brand-dark mb-2">Ingeniero Informático</h3>
            <p className="text-brand-primary font-semibold mb-4">Arquitectura de Sistemas</p>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>• Diseño de arquitectura escalable</li>
              <li>• Integración de sistemas complejos</li>
              <li>• Optimización de infraestructura</li>
              <li>• Seguridad y performance</li>
            </ul>
          </motion.div>

          {/* Programador */}
          <motion.div
            variants={fadeInUp}
            className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl shadow-lg border border-green-100"
          >
            <div className="text-5xl mb-4">💻</div>
            <h3 className="text-xl font-bold text-brand-dark mb-2">Programador</h3>
            <p className="text-brand-primary font-semibold mb-4">Desarrollo Web y Apps</p>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>• Desarrollo frontend y backend</li>
              <li>• Apps nativas Android</li>
              <li>• Integración de APIs y pasarelas</li>
              <li>• Testing y debugging</li>
            </ul>
          </motion.div>

          {/* Publicista */}
          <motion.div
            variants={fadeInUp}
            className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl shadow-lg border border-purple-100"
          >
            <div className="text-5xl mb-4">📣</div>
            <h3 className="text-xl font-bold text-brand-dark mb-2">Publicista</h3>
            <p className="text-brand-primary font-semibold mb-4">Estrategia de Campañas</p>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>• Estrategia de marketing digital</li>
              <li>• Campañas Meta Ads y Google Ads</li>
              <li>• Segmentación de audiencias</li>
              <li>• Optimización de ROAS</li>
            </ul>
          </motion.div>

          {/* Diseñador Gráfico */}
          <motion.div
            variants={fadeInUp}
            className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl shadow-lg border border-pink-100"
          >
            <div className="text-5xl mb-4">🎨</div>
            <h3 className="text-xl font-bold text-brand-dark mb-2">Diseñador Gráfico</h3>
            <p className="text-brand-primary font-semibold mb-4">Identidad Visual</p>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>• Diseño de identidad visual</li>
              <li>• UI/UX de interfaces</li>
              <li>• Creatividades para campañas</li>
              <li>• Assets para redes sociales</li>
            </ul>
          </motion.div>

          {/* Community Manager */}
          <motion.div
            variants={fadeInUp}
            className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl shadow-lg border border-orange-100"
          >
            <div className="text-5xl mb-4">💬</div>
            <h3 className="text-xl font-bold text-brand-dark mb-2">Community Manager</h3>
            <p className="text-brand-primary font-semibold mb-4">Gestión de Redes</p>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>• Gestión de redes sociales</li>
              <li>• Creación de contenido</li>
              <li>• Interacción con comunidad</li>
              <li>• Reportes de engagement</li>
            </ul>
          </motion.div>

          {/* Edilio Beas - Líder */}
          <motion.div
            variants={fadeInUp}
            className="bg-gradient-to-br from-[#05121F] to-[#0a1f35] p-8 rounded-2xl shadow-lg border border-[#C5A059]/30 text-white"
          >
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-2">Edilio Beas</h3>
            <p className="text-[#C5A059] font-semibold mb-4">Líder de Proyecto</p>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>• Diagnóstico estratégico</li>
              <li>• Coordinación del equipo</li>
              <li>• Un solo punto de contacto</li>
              <li>• Control de calidad</li>
            </ul>
          </motion.div>

        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#05121F] via-[#0a1f35] to-[#05121F] text-white p-8 md:p-12 rounded-2xl text-center border border-[#C5A059]/30"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">🚀 ¿Tu proyecto requiere equipo especializado?</h3>
          <p className="text-white/80 mb-6 text-lg">E-commerce, Apps, ERP/CRM y proyectos a medida</p>
          <a
            href={SETMORE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#C5A059] text-white font-bold rounded-xl hover:bg-[#D4AF6A] transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Calendar size={20} />
            Agenda tu consulta gratuita
          </a>
        </motion.div>

      </div>
    </section>
  )
}
