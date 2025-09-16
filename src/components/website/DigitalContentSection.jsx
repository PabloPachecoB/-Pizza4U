import React, { useState } from 'react';
import { Card, Container, Button } from '../ui';

const DigitalContentSection = () => {
  const [contentTab, setContentTab] = useState('videos');

  const videos = [
    { title: 'Cómo Hacemos Nuestras Pizzas', description: 'Descubre el proceso artesanal detrás de cada pizza', duration: '02:45' },
    { title: 'Ingredientes Frescos', description: 'La calidad que marca la diferencia', duration: '01:30' },
    { title: 'Tour por Nuestra Cocina', description: 'Conoce nuestras instalaciones', duration: '03:15' }
  ];

  const galleryImages = [
    { title: 'Pizza Margherita Especial', icon: 'fas fa-pizza-slice' },
    { title: 'Ambiente Familiar', icon: 'fas fa-utensils' },
    { title: 'Horno de Leña', icon: 'fas fa-fire' },
    { title: 'Ingredientes Frescos', icon: 'fas fa-seedling' },
    { title: 'Nuestro Equipo', icon: 'fas fa-users' },
    { title: 'Clientes Satisfechos', icon: 'fas fa-heart' }
  ];

  const podcastEpisodes = [
    { number: '01', title: 'El Arte de la Pizza Napolitana', description: 'Descubre los secretos de la auténtica pizza italiana', duration: '15 min' },
    { number: '02', title: 'Ingredientes que Transforman', description: 'La importancia de la calidad en cada bocado', duration: '18 min' },
    { number: '03', title: 'Historia de la Pizzería Familiar', description: 'Cómo Pizza4U se convirtió en tradición', duration: '22 min' }
  ];

  return (
    <section id="contenido-digital" className="py-20">
      <Container>
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 text-gray-800">+Pizza4U - Contenido Digital</h2>
        
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          <Button
            variant={contentTab === 'videos' ? 'primary' : 'outline'}
            onClick={() => setContentTab('videos')}
            icon="fas fa-play-circle"
          >
            Videos
          </Button>
          <Button
            variant={contentTab === 'imagenes' ? 'primary' : 'outline'}
            onClick={() => setContentTab('imagenes')}
            icon="fas fa-images"
          >
            Imágenes
          </Button>
          <Button
            variant={contentTab === 'podcast' ? 'primary' : 'outline'}
            onClick={() => setContentTab('podcast')}
            icon="fas fa-podcast"
          >
            Estella Podcast
          </Button>
        </div>

        {contentTab === 'videos' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
            {videos.map((video, index) => (
              <Card key={index} hover className="overflow-hidden">
                <div className="bg-gradient-to-br from-orange-400 to-orange-600 h-48 flex items-center justify-center relative">
                  <i className="fas fa-play text-white text-3xl"></i>
                  <span className="absolute bottom-3 right-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </span>
                </div>
                <div className="p-6">
                  <h4 className="font-semibold mb-2">{video.title}</h4>
                  <p className="text-gray-600 text-sm">{video.description}</p>
                </div>
              </Card>
            ))}
          </div>
        )}

        {contentTab === 'imagenes' && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 animate-fade-in">
            {galleryImages.map((image, index) => (
              <Card key={index} hover className="overflow-hidden aspect-square">
                <div className="bg-gradient-to-br from-orange-400 to-orange-600 h-full flex flex-col">
                  <div className="flex-1 flex items-center justify-center">
                    <i className={`${image.icon} text-white text-3xl`}></i>
                  </div>
                  <div className="p-3">
                    <p className="text-sm text-center font-medium text-white">{image.title}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {contentTab === 'podcast' && (
          <div className="max-w-4xl mx-auto animate-fade-in">
            <Card className="p-8 mb-8 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <i className="fas fa-microphone text-3xl"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Estella - Historias de Sabor</h3>
                  <p className="opacity-90">Tu anfitriona culinaria te cuenta historias fascinantes del mundo gastronómico</p>
                </div>
              </div>
            </Card>

            <div className="space-y-4">
              {podcastEpisodes.map((episode, index) => (
                <Card key={index} hover className="p-6">
                  <div className="flex items-center space-x-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {episode.number}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg mb-1">{episode.title}</h4>
                      <p className="text-gray-600 mb-2">{episode.description}</p>
                      <span className="text-orange-500 text-sm font-medium">{episode.duration}</span>
                    </div>
                    <Button variant="primary" size="sm" icon="fas fa-play">
                      Reproducir
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};

export default DigitalContentSection;