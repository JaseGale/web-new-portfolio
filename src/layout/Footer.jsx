import Box from '../components/Box'
import Text from '../components/Text'
import ContactMe from './ContactMe'
import { faFacebook, faGithub, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'


function Footer() {
  return (
    <Box as='footer' id="contact-me">
        <Box className="contact__container d-flex spc-btwn">
            <Box className="contact__title">
                <Text as='h4'>Contact</Text>
                <Text className="contact-parrafe">
                    I would love to hear about your project and how I <br />
                    could help. Please fill in the form, and I'll get back <br />
                    to you as soon as possible.
                </Text>                
            </Box>
            <Box>
              <ContactMe/>
            </Box>     
        </Box>
        <Box className="post-footer">
          <Box className="name-and-links d-flex spc-btwn">
              <Box className="adamkeyes">
                <Text as="h2">jasongaleano</Text>
              </Box>

              <Box className="media-links-2 d-flex spc-btwn">
              <a href="https://github.com/JaseGale"><FontAwesomeIcon icon={faGithub} size='2x'/></a>
              <a href="https://web.facebook.com/JasonGaleano88/?locale=es_LA"><FontAwesomeIcon icon={faFacebook} size='2x'/></a>
              <a href="https://www.linkedin.com/in/jason-galeano-ab3970264/"><FontAwesomeIcon icon={faLinkedin} size='2x'/></a>
              <a href="https://x.com/GaleanoJas88"><FontAwesomeIcon icon={faXTwitter} size='2x'/></a>
              </Box>
          </Box>
        </Box>
    </Box>
  )
}

export default Footer