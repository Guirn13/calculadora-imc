import { Button, Flex, Input, Text } from '@chakra-ui/react'
import { Form, Formik } from 'formik'
import * as yup from 'yup'

const initialValues = {
  height: '',
  weight: '',
}

const ImcSchema = yup.object().shape({
  height: yup
    .number()
    .required('A altura é obrigatória')
    .min(50, 'A altura mínima é 50 cm')
    .max(300, 'A altura máxima é 300 cm'),
  weight: yup
    .number()
    .required('O peso é obrigatório')
    .min(10, 'O peso mínimo é 10 kg')
    .max(500, 'O peso máximo é 500 kg'),
})

const CalculatorIMC = (height: number, weight: number) => {
  return weight / ((height / 100) * (height / 100))
}

interface Props {
  calculatorOnchange?: (value: number) => void
}

export default function Calculator({ calculatorOnchange }: Readonly<Props>) {
  return (
    <Flex
      bg="green.100"
      justify="center"
      align="center"
      h="500px"
      w="400px"
      borderRadius="8px"
      mx="auto"
      direction="column"
      gap="4"
    >
      <Text fontSize="2xl" fontWeight="bold" mb="4">
        Calculadora de IMC
      </Text>
      <Formik
        initialValues={initialValues}
        validationSchema={ImcSchema}
        onSubmit={values => {
          const result = CalculatorIMC(
            Number(values.height),
            Number(values.weight)
          )
          calculatorOnchange?.(result)
        }}
        onReset={() => {
          calculatorOnchange?.(0)
        }}
      >
        {({ handleChange, values, errors, touched }) => (
          <Form>
            <Flex direction="column">
              <Input
                bg="white"
                name="height"
                type="number"
                placeholder="Digite sua altura em cm"
                onChange={handleChange}
                value={values.height}
                borderColor={
                  touched.height && errors.height ? 'red.500' : undefined
                }
              />
              {touched.height && errors.height && (
                <Text color="red.500" fontSize="sm" mt="1">
                  {errors.height}
                </Text>
              )}
            </Flex>

            <Flex direction="column" mt="2">
              <Input
                bg="white"
                name="weight"
                type="number"
                placeholder="Digite Peso em kg"
                onChange={handleChange}
                value={values.weight}
                borderColor={
                  touched.weight && errors.weight ? 'red.500' : undefined
                }
              />
              {touched.weight && errors.weight && (
                <Text color="red.500" fontSize="sm" mt="1">
                  {errors.weight}
                </Text>
              )}
            </Flex>

            <Button type="submit" mt="4" colorScheme="green" width="full">
              Calcular IMC
            </Button>

            <Button type="reset" mt="2" colorScheme="red" width="full">
              Limpar
            </Button>
          </Form>
        )}
      </Formik>
    </Flex>
  )
}
