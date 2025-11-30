import { useScrollToContact } from "../hooks/useScrollToContact.js"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faFacebook, faGithub, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons"
import Box from '../components/Box'
import Text from '../components/Text'


function Header() {

  const scrollToContact = useScrollToContact();

  return (
    //Adam Keyes Presentation
    <Box as='header'>
      <img src="src/images/Jasonportfolioweb.png" alt="Imagen de Adam Keyes" className='profile-pic'/>
      <img src="src/images/pattern-circle.svg" alt="Imagen Círculo" className='pattern-circle'/>        
        <Box className="name-and-links d-flex spc-btwn">
            <Box className="jasongaleano">
                <Text as="h2">jasongaleano</Text>
            </Box>
            <Box className="media-links d-flex spc-btwn">
            <a href="https://github.com/JaseGale"><FontAwesomeIcon icon={faGithub} size='2x'/></a>
            <a href="https://web.facebook.com/JasonGaleano88/?locale=es_LA"><FontAwesomeIcon icon={faFacebook} size='2x'/></a>
            <a href="https://www.linkedin.com/in/jason-galeano-ab3970264/"><FontAwesomeIcon icon={faLinkedin} size='2x'/></a>
            <a href="https://x.com/GaleanoJas88"><FontAwesomeIcon icon={faXTwitter} size='2x'/></a>
            </Box>
        </Box>
      <Text as='h1'>
        Nice to meet you! <br />
        I'm <Text as="strong">Jason Galeano</Text>.  
      </Text>
      <Text>
        Based in Buenos Aires, Argentina. I'm a Fullstack Jr Developer <br />
        passionate about building accesible web apps <br />
        that users love.
      </Text>
      <a 
        href="#!"
        className='contact' 
        onClick={(e) => {
          e.preventDefault();
          scrollToContact();
        }}
      >
        CONTACT ME
      </a>
    </Box>
  )
}

export default Header