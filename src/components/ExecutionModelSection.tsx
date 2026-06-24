import { motion } from 'framer-motion'
import { Calendar } from 'lucide-react'
import { SETMORE_LINK } from '@/data/setmore'
import { staggerContainer, fadeInUp } from '@/utils/animations'

export default function ExecutionModelSection() {
  return (
    <section
      id="modelo-ejecucion"
      className="py-20 bg-gradient-to-br from-[#f0f7ff] to-white"
      aria-labelledby="execution-heading"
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
            id="execution-heading"
            variants={fadeInUp}
            className="text-3xl sm:text-4xl font-heading font-bold text-brand-dark mb-4"
          >
            🤖👥 MODELO DE EJECUCIÓN: LO MEJOR DE DOS MUNDOS
          </motion.h2>
        </motion.div>

        {/* Model Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          
          {/* IA Column */}
          <motion.div
            variants={fadeInUp}
            className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-green-500"
          >
            <div className="text-5xl mb-4">🤖</div>
            <h3 className="text-2xl font-bold text-brand-dark mb-2">CON INTELIGENCIA ARTIFICIAL</h3>
            <p className="text-gray-600 italic mb-6">Rápido • Económico • Escalable</p>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-green-500 flex-shrink-0">✅</span>
                <span>Google Perfil de Empresa optimizado</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-green-500 flex-shrink-0">✅</span>
                <span>WhatsApp Business Pro con catálogo visual</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-green-500 flex-shrink-0">✅</span>
                <span>Optimización de 2 RRSS + Contenido IA</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-green-500 flex-shrink-0">✅</span>
                <span>Landing Page Básica (1 sección)</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-green-500 flex-shrink-0">✅</span>
                <span>Web Corporativa (6 secciones)</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-green-500 flex-shrink-0">✅</span>
                <span>Fábrica de Contenido RRSS con IA (mensual)</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-green-500 flex-shrink-0">✅</span>
                <span>Gestión de Campañas Ads (Meta/Google)</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-green-500 flex-shrink-0">✅</span>
                <span>Pack Posicionamiento (integra los 4 primeros)</span>
              </li>
            </ul>
            
            <div className="bg-gray-50 p-4 rounded-xl">
              <strong className="text-brand-primary">💡 Ventaja:</strong>
              <p className="text-gray-600 text-sm mt-1">
                Implementación rápida, costos reducidos, resultados medibles.
              </p>
            </div>
          </motion.div>

          {/* Human Team Column */}
          <motion.div
            variants={fadeInUp}
            className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-blue-500"
          >
            <div className="text-5xl mb-4">👥</div>
            <h3 className="text-2xl font-bold text-brand-dark mb-2">CON EQUIPO HUMANO ESPECIALIZADO</h3>
            <p className="text-gray-600 italic mb-6">Expertise • Profundidad • Personalización Total</p>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-blue-500 flex-shrink-0">✅</span>
                <span>👨‍💻 Ingeniero Informático: arquitectura de sistemas</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-blue-500 flex-shrink-0">✅</span>
                <span>💻 Programador: desarrollo web y apps</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-blue-500 flex-shrink-0">✅</span>
                <span>📣 Publicista: estrategia de campañas</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-blue-500 flex-shrink-0">✅</span>
                <span>🎨 Diseñador Gráfico: identidad visual</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-blue-500 flex-shrink-0">✅</span>
                <span>💬 Community Manager: gestión de redes</span>
              </li>
            </ul>
            
            <div className="bg-gray-50 p-4 rounded-xl">
              <strong className="text-brand-primary">💡 Proyectos complejos y a medida:</strong>
              <ul className="text-gray-600 text-sm mt-2 space-y-1 ml-4">
                <li>• E-commerce Full (pasarelas de pago, inventario, logística)</li>
                <li>• App Android de Ventas y Fidelización</li>
                <li>• ERP/CRM Adaptado a PyMEs</li>
                <li>• <strong>Y otros servicios a medida según necesidades específicas</strong></li>
              </ul>
            </div>
          </motion.div>
        </motion.div>

        {/* Role as Leader */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-white p-8 rounded-2xl shadow-lg mb-16"
        >
          <h3 className="text-2xl font-bold text-brand-dark text-center mb-8">
            🎯 ROL COMO LÍDER DE PROYECTO
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <strong className="text-brand-primary block mb-2">Diagnóstico Estratégico</strong>
              <p className="text-gray-600 text-sm">Análisis del negocio y diseño de la solución perfecta</p>
            </div>
            <div className="text-center">
              <strong className="text-brand-primary block mb-2">Coordinación</strong>
              <p className="text-gray-600 text-sm">Dirección del equipo o configuración de IA según complejidad</p>
            </div>
            <div className="text-center">
              <strong className="text-brand-primary block mb-2">Un Solo Contacto</strong>
              <p className="text-gray-600 text-sm">El cliente habla con Edilio Beas, quien gestiona todo el proceso</p>
            </div>
            <div className="text-center">
              <strong className="text-brand-primary block mb-2">Control de Calidad</strong>
              <p className="text-gray-600 text-sm">Garantía de que cada entregable cumple las expectativas</p>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-brand-primary text-white p-8 md:p-12 rounded-2xl text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">🚀 ¿Listo para transformar tu negocio?</h3>
          <p className="text-white/80 mb-6 text-lg">La combinación perfecta: expertise humano + velocidad de IA</p>
          <a
            href={SETMORE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-primary font-bold rounded-xl hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Calendar size={20} />
            Agenda tu consulta gratuita
          </a>
        </motion.div>

      </div>
    </section>
  )
}
