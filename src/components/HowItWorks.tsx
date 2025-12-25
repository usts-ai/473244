import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Créez votre compte',
      description: 'Inscrivez-vous en quelques minutes avec votre email et créez votre profil utilisateur.',
      icon: '👤',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80',
    },
    {
      number: '02',
      title: 'Planifiez votre expédition',
      description: 'Remplissez les détails de votre expédition : origine, destination, type de marchandise.',
      icon: '📋',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
    },
    {
      number: '03',
      title: 'Suivez en temps réel',
      description: 'Recevez des notifications push et suivez l\'avancement de votre expédition en direct.',
      icon: '📍',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    },
    {
      number: '04',
      title: 'Payez en toute sécurité',
      description: 'Effectuez vos paiements via notre plateforme sécurisée et recevez vos confirmations.',
      icon: '💳',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    },
  ];

  return (
    <section
      id="comment"
      className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Comment ça marche
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Quatre étapes simples pour commencer à utiliser Yapoto
          </p>
        </motion.div>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } items-center gap-12`}
            >
              <div className="flex-1">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative overflow-hidden rounded-2xl shadow-2xl"
                >
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-600/40 to-transparent" />
                  <div className="absolute top-4 left-4 w-16 h-16 bg-white rounded-full flex items-center justify-center text-2xl shadow-lg">
                    {step.icon}
                  </div>
                </motion.div>
              </div>

              <div className="flex-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                >
                  <div className="text-6xl font-bold text-blue-100 mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
