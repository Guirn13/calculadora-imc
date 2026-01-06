import { Flex, Text } from '@chakra-ui/react'

interface Props {
  imc: number
}

const classifyIMC = (imc: number) => {
  if (imc < 18.5) return 'Abaixo do peso'
  if (imc >= 18.5 && imc < 24.9) return 'Peso normal'
  if (imc >= 25 && imc < 29.9) return 'Sobrepeso'
  if (imc >= 30) return 'Obesidade'
  return ''
}

export default function ClassifyImc({ imc = 0 }: Readonly<Props>) {
  return (
    <Flex mt="8" direction="column" left="80%" align="center">
      {imc > 0 && (
        <Text mt="4" fontSize="lg">
          Seu IMC é {imc.toFixed(2)} - {classifyIMC(imc)}
        </Text>
      )}
    </Flex>
  )
}
