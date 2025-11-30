import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faFacebook, faTwitter, faPinterest, faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons"
import Box from '../components/Box'
import Text from '../components/Text'

function Header() {
  return (
    //Adam Keyes Presentation
    <Box as='header'>
      <img src="src/images/image-profile-desktop.webp" alt="Imagen de Adam Keyes" className='profile-pic'/>
      <img src="src/images/pattern-circle.svg" alt="Imagen Círculo" className='pattern-circle'/>        
        <Box className="name-and-links d-flex spc-btwn">
            <Box className="adamkeyes">
                <Text as="h2">adamkeyes</Text>
            </Box>
            <Box className="media-links d-flex spc-btwn">
            <a href="https://github.com"><FontAwesomeIcon icon={faGithub} size='2x'/></a>
            <a href="https://facebook.com"><FontAwesomeIcon icon={faFacebook} size='2x'/></a>
            <a href="https://linkedin.com"><FontAwesomeIcon icon={faLinkedin} size='2x'/></a>
            <a href="https://twitter.com"><FontAwesomeIcon icon={faTwitter} size='2x'/></a>
            </Box>
        </Box>
      <Text as='h1'>
        Nice to meet you! <br />
        I'm <Text as="strong">Adam Keyes</Text>.  
      </Text>
      <Text>
        Based in the UK, I'm a front-end developer <br />
        passionate about building accesible web apps <br />
        that users love.
      </Text>
      <a href="#contact-me" className='contact'>CONTACT ME</a>
    </Box>
  )
}

export default Header