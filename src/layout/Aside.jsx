import React from 'react'
import Box from '../components/Box'
import Text from '../components/Text'

function Aside() {
  return (
    <Box as='aside'>
        <Box as='section' className="experience grid">
            <Box as='article' className="programming-lenguages">
                <Text as='h6'>HTML</Text>
                <Text className="years-exp">4 Years Experience </Text>
            </Box>
            <Box as='article' className="programming-lenguages">
                <Text as='h6'>CSS</Text>
                <Text className="years-exp">4 Years Experience </Text>
            </Box>
            <Box as='article' className="programming-lenguages">
                <Text as='h6'>Javascript</Text>
                <Text className="years-exp">4 Years Experience </Text>
            </Box>
            <Box as='article' className="programming-lenguages">
                <Text as='h6'>Accesibility</Text>
                <Text className="years-exp">4 Years Experience </Text>
            </Box>
            <Box as='article' className="programming-lenguages">
                <Text as='h6'>React</Text>
                <Text className="years-exp">4 Years Experience </Text>
            </Box>
            <Box as='article' className="programming-lenguages">
                <Text as='h6'>Sass</Text>
                <Text className="years-exp">4 Years Experience </Text>
            </Box>
        </Box>
    </Box>
  )
}

export default Aside