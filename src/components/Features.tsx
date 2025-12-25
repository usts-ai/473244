import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      icon: '📦',
      title: 'Gestion des Expéditions',
      description: 'Créez, suivez et gérez vos expéditions de manière simple et intuitive avec notre interface moderne.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: '🔔',
      title: 'Notifications en Temps Réel',
      description: 'Recevez des mises à jour instantanées sur le statut de vos expéditions via des notifications push.',
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      icon: '💳',
      title: 'Suivi des Paiements',
      description: 'Gérez vos transactions financières en toute sécurité avec un suivi clair et transparent.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: '🌍',
      title: 'Europe - RDC',
      description: 'Connectez facilement l\'Europe et la République Démocratique du Congo avec une plateforme dédiée.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: '📱',
      title: 'Application Mobile',
      description: 'Accédez à toutes les fonctionnalités depuis votre smartphone avec une application responsive.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: '🔒',
      title: 'Sécurité Avancée',
      description: 'Vos données sont protégées par des systèmes de sécurité de pointe et une authentification sécurisée.',
      color: 'from-red-500 to-red-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section
      id="fonctionnalites"
      className="py-20 bg-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600" />
      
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
              Fonctionnalités
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez toutes les fonctionnalités qui font de Yapoto la solution logistique idéale
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
                className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center text-3xl mb-6 shadow-lg`}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
