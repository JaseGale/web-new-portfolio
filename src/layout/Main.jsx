import Box from '../components/Box'
import Text from '../components/Text'
import { useScrollToContact } from '../hooks/useScrollToContact';

function Main() {

    const scrollToContact = useScrollToContact()

  return (
    <Box as='main'>
        <Box className="projects-and-contact d-flex spc-btwn algn-center">
            <Text as='h3'>Projects</Text>
            <a 
                href="#!" 
                className='contact-2'
                onClick={(e) => {
                    e.preventDefault();
                    scrollToContact();
                    }}
                >
                    CONTACT ME
                </a>
        </Box>
        <Box as='section' className="projects">
            <Box className="project__card">
                <Box className="image-container">
                    <img src="src/images/thumbnail-project-1-large.webp" alt="Imagen de Proyecto 1" className="card__image"/>
                    <Box className="overlay">
                        <a href="#!">VIEW PROJECT</a>
                        <br />
                        <a href="https://github.com/JaseGale">VIEW CODE</a>
                    </Box>
                </Box>
                <Text as='strong' className="card__title">DESIGN PORTFOLIO</Text>
                <Box className="card-used-lenguages">
                    <Text as='span' className="card__leng">HTML</Text>
                    <Text as='span' className="card__leng">CSS</Text>
                </Box>
            </Box>
            <Box className="project__card">
                <Box className="image-container">
                    <img src="src/images/thumbnail-project-2-large.webp" alt="Imagen de Proyecto 2" className="card__image"/>
                    <Box className="overlay">
                        <a href="#!">VIEW PROJECT</a>
                        <br />
                        <a href="https://github.com/JaseGale">VIEW CODE</a>
                    </Box>
                </Box>        
                <Text as='strong' className="card__title">E-LEARNING LANDING PAGE</Text>
                <Box className="card-used-lenguages">
                    <Text as='span' className="card__leng">HTML</Text>
                    <Text as='span' className="card__leng">CSS</Text>
                </Box>
            </Box>
            <Box className="project__card">
                <Box className="image-container">
                    <img src="src/images/thumbnail-project-3-large.webp" alt="Imagen de Proyecto 3" className="card__image"/>
                    <Box className="overlay">
                        <a href="#!">VIEW PROJECT</a>
                        <br />
                        <a href="https://github.com/JaseGale">VIEW CODE</a>
                    </Box>
                </Box>        
                <Text as='strong' className="card__title">TODO WEB APP</Text>
                <Box className="card-used-lenguages">
                    <Text as='span' className="card__leng">HTML</Text>
                    <Text as='span' className="card__leng">CSS</Text>
                    <Text as='span' className="card__leng">JAVASCRIPT</Text>
                </Box>
            </Box>
            <Box className="project__card">
                <Box className="image-container">
                    <img src="src/images/thumbnail-project-4-large.webp" alt="Imagen de Proyecto 4" className="card__image"/>
                    <Box className="overlay">
                        <a href="#!">VIEW PROJECT</a>
                        <br />
                        <a href="https://github.com/JaseGale">VIEW CODE</a>
                    </Box>
                </Box>        
                <Text as='strong' className="card__title">ENTERTAINMENT WEB APP</Text>
                <Box className="card-used-lenguages">
                    <Text as='span' className="card__leng">HTML</Text>
                    <Text as='span' className="card__leng">CSS</Text>
                    <Text as='span' className="card__leng">JAVASCRIPT</Text>
                </Box>
            </Box>
            <Box className="project__card">
                <Box className="image-container">
                    <img src="src/images/thumbnail-project-5-large.webp" alt="Imagen de Proyecto 5" className="card__image"/>
                    <Box className="overlay">
                        <a href="#!">VIEW PROJECT</a>
                        <br />
                        <a href="https://github.com/JaseGale">VIEW CODE</a>
                    </Box>
                </Box>        
                <Text as='strong' className="card__title">MEMORY GAME</Text>
                <Box className="card-used-lenguages">
                    <Text as='span' className="card__leng">HTML</Text>
                    <Text as='span' className="card__leng">CSS</Text>
                    <Text as='span' className="card__leng">JAVASCRIPT</Text>
                </Box>
            </Box>
            <Box className="project__card">
                <Box className="image-container">
                    <img src="src/images/thumbnail-project-6-large.webp" alt="Imagen de Proyecto 6" className="card__image"/>
                    <Box className="overlay">
                        <a href="#!">VIEW PROJECT</a>
                        <br />
                        <a href="https://github.com/JaseGale">VIEW CODE</a>
                    </Box>
                </Box>        
                <Text as='strong' className="card__title">GALLERY ART SHOWCASE</Text>
                <Box className="card-used-lenguages">
                    <Text as='span' className="card__leng">HTML</Text>
                    <Text as='span' className="card__leng">CSS</Text>
                    <Text as='span' className="card__leng">JAVASCRIPT</Text>
                </Box>
            </Box>
        </Box>
    </Box>
  )
}

export default Main