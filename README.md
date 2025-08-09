# 🌿 Yachay - Plataforma de Idiomas Originarios de Bolivia

**Yachay** (palabra quechua que significa "conocimiento" o "saber") es una plataforma web interactiva diseñada para preservar, enseñar y promover los idiomas originarios de Bolivia: **Guaraní**, **Quechua** y **Aimara**.

![Yachay Demo](https://via.placeholder.com/800x400/667eea/white?text=Yachay+-+Idiomas+Originarios+de+Bolivia)

## 🎯 Características Principales

### 📚 **Aprendizaje Interactivo**
- **Lecciones estilo Duolingo**: Sistema gamificado de aprendizaje por niveles
- **Ejercicios variados**: Traducción, comprensión, pronunciación
- **Progreso personalizado**: Seguimiento individual del avance

### 🔤 **Traductor Multiidioma**
- Traducción bidireccional entre español y lenguas originarias
- Interfaz intuitiva con intercambio de idiomas
- Diccionario básico integrado

### 💬 **Chat Conversacional**
- Práctica interactiva mediante chat
- Simulación de conversaciones reales
- Retroalimentación inmediata

### 🏛️ **Riqueza Cultural**
- Información detallada sobre cada pueblo originario
- Contexto histórico y cultural
- Filosofías y cosmovisiones ancestrales

### ⚙️ **Personalización**
- Configuración inicial por usuario
- Selección de nivel (Principiante a Avanzado)
- Tiempo de estudio adaptable (5 min - 1 hora)

## 🗣️ Idiomas Incluidos

### 🌿 **Guaraní**
- **Región**: Tierras bajas del oriente boliviano (Chaco)
- **Filosofía**: Ñande Reko (nuestro modo de ser)
- **Ejemplo**: "Mba'eichapa" = "Hola"

### ⛰️ **Quechua** 
- **Región**: Andes bolivianos
- **Filosofía**: Sumak Kawsay (buen vivir), Ayni (reciprocidad)
- **Ejemplo**: "Imaynalla" = "Hola"

### ☀️ **Aimara**
- **Región**: Altiplano boliviano
- **Filosofía**: Cosmovisión circular del tiempo
- **Ejemplo**: "Kamisaraki" = "Hola"

## 🚀 Instalación y Uso

### **Opción 1: Uso Directo (Recomendado)**
```bash
# Clonar el repositorio
git clone https://github.com/usuario/yachay-idiomas-originarios.git
cd yachay-idiomas-originarios

# Abrir directamente en el navegador
open index.html
# O en Linux:
xdg-open index.html
```

### **Opción 2: Con Servidor Local**
```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start
# O directamente:
npx live-server --port=3000 --open=/index.html
```

### **Opción 3: Servidor Python Simple**
```bash
# Python 3
python -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```

Luego visita: `http://localhost:3000`

## 🏗️ Estructura del Proyecto

```
yachay-idiomas-originarios/
├── index.html          # Página principal
├── styles.css          # Estilos y diseño
├── script.js           # Funcionalidad interactiva
├── package.json        # Configuración del proyecto
├── README.md          # Documentación
└── assets/            # Recursos adicionales (futuro)
    ├── images/
    ├── audio/
    └── videos/
```

## 💻 Tecnologías Utilizadas

- **HTML5**: Estructura semántica moderna
- **CSS3**: Diseño responsivo con Grid y Flexbox
- **JavaScript (ES6+)**: Funcionalidad interactiva
- **Font Awesome**: Iconografía
- **Google Fonts (Inter)**: Tipografía moderna
- **Local Storage**: Persistencia de progreso

## 🎨 Características Técnicas

### **Diseño Responsivo**
- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (hasta 767px)

### **Compatibilidad**
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### **Características UX**
- 🎨 Interfaz moderna y atractiva
- ⚡ Carga rápida sin dependencias pesadas
- 🔄 Animaciones suaves y transiciones
- 💾 Progreso guardado localmente
- 🌙 Preparado para modo oscuro (futuro)

## 📊 Funcionalidades Implementadas

- [x] **Estructura base del sitio web**
- [x] **Sistema de configuración inicial personalizada**
- [x] **Lecciones interactivas con ejercicios múltiples**
- [x] **Traductor bidireccional funcional**
- [x] **Chat conversacional para práctica**
- [x] **Información cultural detallada**
- [x] **Sistema de progreso y logros**
- [x] **Diseño responsivo completo**
- [x] **Persistencia de datos local**

## 🔮 Características Futuras

### **Versión 2.0 (Planeada)**
- [ ] 🔊 **Sistema de pronunciación con audio**
- [ ] 🎮 **Más tipos de ejercicios gamificados**
- [ ] 👥 **Sistema de usuarios y perfiles**
- [ ] 🏆 **Logros y medallias**
- [ ] 📱 **PWA (Progressive Web App)**

### **Versión Premium (Concepto)**
- [ ] 🤖 **IA conversacional avanzada**
- [ ] 🎤 **Reconocimiento de voz**
- [ ] 📚 **Cursos estructurados por niveles**
- [ ] 👨‍🏫 **Tutores virtuales especializados**
- [ ] 📊 **Analytics detallados de progreso**

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Esta plataforma busca preservar y promover las lenguas originarias de Bolivia.

### **Cómo contribuir:**
1. Fork del repositorio
2. Crear rama para nueva funcionalidad (`git checkout -b feature/nueva-caracteristica`)
3. Commit de cambios (`git commit -am 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Crear Pull Request

### **Áreas que necesitan ayuda:**
- 🗣️ **Contenido lingüístico**: Más frases, expresiones y vocabulario
- 🎨 **Diseño**: Mejoras en UI/UX
- 🔊 **Audio**: Pronunciaciones nativas
- 📱 **Desarrollo**: Nuevas funcionalidades
- 🌍 **Traducción**: Soporte para más dialectos

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🙏 Agradecimientos

- **Pueblos originarios de Bolivia** por preservar estas lenguas milenarias
- **Comunidades guaraní, quechua y aimara** por su rica herencia cultural
- **Educadores** comprometidos con la diversidad lingüística
- **Desarrolladores** que contribuyen al código abierto

## 📞 Contacto

**Eduardo** - Desarrollador Principal
- 📧 Email: [tu-email@ejemplo.com]
- 🐙 GitHub: [@tu-usuario]
- 🌍 Bolivia 🇧🇴

---

### 🌟 **"Yachayqa kani, yachayqa kani"** *(Quechua)*
### *"El conocimiento existe, el conocimiento permanece"*

---

**⭐ Si este proyecto te resulta útil, ¡considera darle una estrella en GitHub!**

**🚀 ¡Juntos preservamos la riqueza lingüística de Bolivia!**
